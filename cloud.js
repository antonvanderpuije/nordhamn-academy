import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';

import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    onSnapshot,
    collection,
    getDocs,
    deleteDoc,
    writeBatch,
    serverTimestamp,
    Timestamp
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const app = initializeApp({
    apiKey: 'AIzaSyCQlfrM-A0BSVou_VJ-TWJOeSMx2LKUSSw',
    authDomain: 'nordhamn-academy-zon-5.firebaseapp.com',
    projectId: 'nordhamn-academy-zon-5',
    appId: '1:908189303467:web:1f4d332b7a3e8439f42dee'
});

const auth = getAuth(app);
const db = getFirestore(app);
const admin = 'aJCkmQMsaefkfefE42JXAAhi5yy1';
const ref = doc(db, 'project', 'state');

let unsub = ()=>{};
let memberUnsub = ()=>{};
let timer;
let ready = false;
let dirty = false;
let saving = null;

const msg = t => $('message').textContent = t;
const status = t => $('cloudStatus').textContent = t;


// KNAPPFUNKTIONER

function action(id, fn){
    $(id).onclick = async()=>{
        try{
            await fn();
        }catch(e){
            msg(e.message);
            status(e.message);
        }
    };
}


// LÖS IN INBJUDNINGSKOD

async function redeem(){
    const u = auth.currentUser;

    if(!u){
        throw Error('Logga in först');
    }

    const code = $('invite').value.trim();

    if(!/^[a-f0-9]{64}$/.test(code)){
        throw Error('Ogiltig kod');
    }

    const batch = writeBatch(db);

    batch.update(
        doc(db, 'invitations', code),
        {
            usedBy: u.uid,
            usedAt: serverTimestamp()
        }
    );

    batch.set(
        doc(db, 'members', u.uid),
        {
            inviteId: code,
            joinedAt: serverTimestamp()
        }
    );

    await batch.commit();

    $('invite').value = '';

    await open(u);
}


// AUTENTISERING

action('login', ()=>{
    return signInWithEmailAndPassword(
        auth,
        $('email').value,
        $('pw').value
    );
});

action('reset', async()=>{
    await sendPasswordResetEmail(
        auth,
        $('email').value
    );

    msg('Återställningsmail begärt.');
});

action('register', async()=>{
    await createUserWithEmailAndPassword(
        auth,
        $('email').value,
        $('pw').value
    );

    await redeem();
});

action('redeem', redeem);

action('logout', async()=>{
    if(saving){
        await saving;
    }

    if(dirty){
        await flush();
    }

    if(dirty){
        throw Error(
            'Det finns osparade ändringar. Försök igen innan du loggar ut.'
        );
    }

    await signOut(auth);
});


// SÄKER AUTOMATISK MOLNSPARING

async function flush(){
    clearTimeout(timer);

    if(saving){
        return saving;
    }

    if(!ready || window.cloudRole !== 'admin' || !dirty){
        return;
    }

    saving = (async()=>{

        while(
            dirty &&
            ready &&
            window.cloudRole === 'admin'
        ){
            dirty = false;

            const payload = JSON.stringify(state);

            try{
                await setDoc(ref, {
                    payload,
                    updatedAt: serverTimestamp()
                });

            }catch(e){
                dirty = true;
                throw e;
            }
        }

        if(!dirty){
            status('Administratör · synkroniserat');
        }

    })();

    try{
        await saving;

    }finally{
        saving = null;
    }
}


// KÖA NYA ÄNDRINGAR

window.queueCloudSave = ()=>{

    if(!ready || window.cloudRole !== 'admin'){
        return;
    }

    dirty = true;

    clearTimeout(timer);

    status('Sparar…');

    timer = setTimeout(()=>{
        flush().catch(e=>{
            status('Synkfel: ' + e.message);
        });
    }, 800);
};


// ÖPPNA PORTALEN

async function open(u){

    unsub();
    memberUnsub();

    clearTimeout(timer);

    ready = false;
    window.cloudRole = null;

    $('portal').hidden = true;
    $('gate').hidden = false;

    if(!u){
        return;
    }

    const owner = u.uid === admin;

    if(!owner){

        const m = await getDoc(
            doc(db, 'members', u.uid)
        );

        if(!m.exists()){
            msg('Inloggad. Lös in din inbjudningskod.');
            return;
        }

        memberUnsub = onSnapshot(
            doc(db, 'members', u.uid),
            s => {

                if(!s.exists()){

                    unsub();

                    ready = false;

                    $('portal').hidden = true;
                    $('gate').hidden = false;

                    window.cloudRole = null;

                    msg('Åtkomst återkallad.');
                }
            }
        );
    }

    window.cloudRole = owner ? 'admin' : 'reader';

    $('player').value = 'Anton';
    $('player').disabled = true;

    $('adminPanel').hidden = !owner;
    $('import').parentElement.hidden = !owner;

    $('gate').hidden = true;
    $('portal').hidden = false;

    state = fresh();
    idx = 0;

    render();

    unsub = onSnapshot(
        ref,
        s => {

            if(s.exists()){

                if(
                    !dirty &&
                    !saving &&
                    !s.metadata.hasPendingWrites
                ){
                    state = JSON.parse(s.data().payload);
                    render();
                }

                ready = true;

                if(!dirty && !saving){
                    status(
                        owner
                        ? 'Administratör · synkroniserat'
                        : 'Studieläge · skrivskyddat'
                    );
                }

            }else{

                ready = false;

                status(
                    'Ingen gemensam sparfil ännu. Administratören måste publicera den.'
                );
            }
        },

        e => {
            ready = false;
            status(e.message);
        }
    );

    if(owner){
        await lists();
    }
}


// ÖVERVAKA INLOGGNING

onAuthStateChanged(auth, u => {
    open(u).catch(e => msg(e.message));
});


// PUBLICERA LOKAL SPARFIL

action('publishLocal', async()=>{

    if(window.cloudRole !== 'admin'){
        throw Error('Administratörsbehörighet krävs.');
    }

    const raw = localStorage.getItem('nh-z5-v1-Anton');

    if(!raw){
        throw Error(
            'Ingen lokal Anton-sparfil. Importera först.'
        );
    }

    const importedState = JSON.parse(raw);

    if(!confirm(
        'Publicera lokal sparfil till gruppen? Kontrollera att materialet får delas.'
    )){
        return;
    }

    if(saving){
        await saving;
    }

    clearTimeout(timer);

    ready = true;
    state = importedState;
    dirty = true;

    render();

    await flush();
});


// SKAPA INBJUDAN

action('newInvite', async()=>{

    if(window.cloudRole !== 'admin'){
        throw Error('Administratörsbehörighet krävs.');
    }

    const code = Array.from(
        crypto.getRandomValues(new Uint8Array(32)),
        b => b.toString(16).padStart(2, '0')
    ).join('');

    await setDoc(
        doc(db, 'invitations', code),
        {
            expiresAt: Timestamp.fromMillis(
                Date.now() + 86400000
            ),
            usedBy: null
        }
    );

    await lists();

    prompt(
        'Skicka koden privat (giltig 24 timmar):',
        code
    );
});


// VISA OCH ÅTERKALLA MEDLEMSKAP

async function lists(){

    for(const [col, id] of [
        ['invitations', 'inviteList'],
        ['members', 'memberList']
    ]){

        const box = $(id);

        box.replaceChildren();

        const snapshot = await getDocs(
            collection(db, col)
        );

        for(const s of snapshot.docs){

            const row = document.createElement('p');

            row.textContent =
                col === 'members'
                ? 'Medlem ' + s.id
                : 'Inbjudan ' + (
                    s.data().usedBy
                    ? 'använd'
                    : 'skapad'
                );

            const b = document.createElement('button');

            b.textContent = 'Återkalla';

            b.onclick = async()=>{

                try{
                    await deleteDoc(s.ref);
                    await lists();

                }catch(e){
                    status(e.message);
                }
            };

            row.append(b);
            box.append(row);
        }
    }
}