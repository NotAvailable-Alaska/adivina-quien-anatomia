
const firebaseConfig = {
apiKey: "AIzaSyA-Uo7Tr2JtrMWeYwFLQq-mQIRT-1JZuZU",
authDomain: "adivina-quien-anatomia.firebaseapp.com",
projectId: "adivina-quien-anatomia",
storageBucket: "adivina-quien-anatomia.firebasestorage.app",
messagingSenderId: "773872366930",
appId: "1:773872366930:web:970151543ffc69e65a768b",
measurementId: "G-1KCF70G3FQ"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();


let categoria="";
let personajes=[];
let cartaBot=null;
let puntaje=0;


const datos={

organos: [
{nombre:"Corazón", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Internal%20organs/detailed-anatomical-heart-model.webp", caracteristicas:["mediastino","cuatro cavidades","bombea sangre"]},
{nombre:"Cerebro", img:"https://preview.free3d.com/img/2019/12/2408240563238208521/lfqdi2or.jpg", caracteristicas:["craneo","controla pensamiento","parte mas grande encefalo"]},
{nombre:"Cerebelo", img:"https://biologia.laguia2000.com/wp-content/uploads/2020/07/Thumbnail_0.pngB7C47418-9ED3-47CD-9E6E-BFAF534CF67DDefault-500x500.jpg", caracteristicas:["equilibrio","parte posterior encefalo"]},
{nombre:"Bulbo raquideo", img:"https://www.visiblebody.com/hubfs/learn/assets/glossary/nervous/nervous-system-medulla-oblongata.png", caracteristicas:["regula respiracion","conecta encefalo medula"]},
{nombre:"Pulmon", img:"https://riberasalud.com/povisa/wp-content/uploads/2021/12/pulmon-cortebaja.png", caracteristicas:["intercambio gaseoso","cavidad toracica"]},
{nombre:"Higado", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/liver-3d-model.webp", caracteristicas:["produce bilis","glandula mas grande","cuadrante superior derecho"]},
{nombre:"Estomago", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/stomach-3d-model.webp", caracteristicas:["acido digestivo","entre esofago intestino"]},
{nombre:"Pancreas", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/pancreas-3d-model.webp", caracteristicas:["produce insulina","endocrino exocrino"]},
{nombre:"Bazo", img:"https://cdn3d.iconscout.com/3d/premium/thumb/bazo-3d-icon-png-download-9405614.png?f=webp", caracteristicas:["defensa inmunologica","lado izquierdo abdomen"]},
{nombre:"Riñon", img:"https://static.vecteezy.com/system/resources/previews/047/831/183/non_2x/3d-rendered-human-kidney-anatomy-model-showcasing-detailed-structure-of-kidneys-adrenal-glands-and-major-blood-vessels-for-educational-use-png.png", caracteristicas:["filtra sangre","equilibrio liquidos"]},
{nombre:"Vesicula biliar", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/gallbladder-3d-model.webp", caracteristicas:["almacena bilis","debajo higado"]},
{nombre:"Intestino delgado", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/small-intestine-3d-model.webp", caracteristicas:["absorbe nutrientes","mas de 2 metros"]},
{nombre:"Intestino grueso", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/large-intestine-3d-model.webp", caracteristicas:["absorbe agua","forma heces"]},
{nombre:"Apendice", img:"https://www.ramonmartincirujanos.com/wp-content/uploads/2021/10/Apendice-1024x1024.jpeg", caracteristicas:["prolongacion intestino grueso","fosa iliaca derecha"]},
{nombre:"Laringe", img:"https://preview.free3d.com/img/2017/07/2212620257053378420/uukb9sng.jpg", caracteristicas:["produce voz"]},
{nombre:"Traquea", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/trachea-3d-model.webp", caracteristicas:["conduce aire pulmones"]},
{nombre:"Esofago", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/esophagus-3d-model.webp", caracteristicas:["transporta alimento"]},
{nombre:"Vejiga urinaria", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-diseases-and-disorders/Urology/3d-model-of-bladder-stone.webp", caracteristicas:["almacena orina","conectada ureteres"]},
{nombre:"Tiroides", img:"https://saludextremadura.ses.es/filescms/ventanafamilia/uploaded_files/CustomContent/tiroides_165.png", caracteristicas:["regula metabolismo","anterior cuello"]},
{nombre:"Hipófisis", img:"https://userscontent2.emaze.com/images/bc0e0cd7-6d2e-494c-9554-25e24d5e46c0/49d7f715-c997-4630-9b7d-c0b92f368f20.png", caracteristicas:["glandula maestra","silla turca"]},
{nombre:"Timo", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/spleen-3d-model.webp", caracteristicas:["linfoide primario","mediastino anterior","madura linfocitos T"]},
{nombre:"Glándula suprarrenal", img:"https://fbi.cults3d.com/uploaders/14196599/illustration-file/027985a4-88c8-4ec0-a504-897c4131ebac/Adrenal_Tumbnail.png", caracteristicas:["sobre rinon","produce cortisol","corteza medula"]},
{nombre:"Útero", img:"https://img.genially.com/6707b8057a2c23001f18b90d/9eef99b1-09b2-4ba1-9936-d4fc6d328623.png", caracteristicas:["muscular hueco","desarrollo feto","pelvis femenina"]},
{nombre:"Próstata", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/prostate-3d-model.webp", caracteristicas:["masculino","rodea uretra","liquido seminal"]},
{nombre:"Faringe", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Internal%20organs/Pharynx.webp", caracteristicas:["digestivo respiratorio","naso oro laringofaringe","conecta boca esofago"]}
],

huesos: [
{nombre:"Fémur", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Lower%20Limb/3D%20Model%20of%20Femur%20(Right).webp", caracteristicas:["mas largo","muslo"]},
{nombre:"Tibia", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Lower%20Limb/3D%20Model%20of%20Tibia%20(Right).webp", caracteristicas:["soporta peso","medial pierna"]},
{nombre:"Peroné (Fíbula)", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Lower%20Limb/3D%20Model%20of%20Fibula%20(Left).webp", caracteristicas:["lateral pierna","no soporta peso"]},
{nombre:"Húmero", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Upper%20Limb/3D%20Model%20of%20Humerus%20(Left).webp", caracteristicas:["brazo","escapula"]},
{nombre:"Radio", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Upper%20Limb/3D%20Model%20of%20Radius%20(Right).webp", caracteristicas:["pronacion supinacion","lateral antebrazo"]},
{nombre:"Ulna", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Free%20Part%20of%20Upper%20Limb/3D%20Model%20of%20Ulna%20(Left).webp", caracteristicas:["olecranon","medial antebrazo"]},
{nombre:"Clavícula", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Pectoral%20Girdle/3D%20Model%20of%20Clavicle%20(Left).webp", caracteristicas:["forma S","une tronco"]},
{nombre:"Escápula", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Bones%20of%20Pectoral%20Girdle/3D%20Model%20of%20Scapula%20(Left).webp", caracteristicas:["plano","cavidad glenoidea"]},
{nombre:"Esternón", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Thoracic%20Skeleton/3D%20Model%20of%20Sternum.webp", caracteristicas:["linea media torax","articula costillas"]},
{nombre:"Mandíbula", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Extracranial%20Bones%20of%20Head/3D%20Model%20of%20Mandible.webp", caracteristicas:["movil craneo","masticacion"]},
{nombre:"Frontal", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Frontal%20Bone.webp", caracteristicas:["forma frente","protege lobulos frontales"]},
{nombre:"Occipital", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Occipital%20Bone.webp", caracteristicas:["foramen magno","posterior craneo"]},
{nombre:"Esfenoides", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Sphenoidal%20Bone.webp", caracteristicas:["forma mariposa","silla turca"]},
{nombre:"Sacro", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Vertebral%20column/3D%20Model%20of%20Sacral%20Bone%20(Sacrum).webp", caracteristicas:["vertebras fusionadas","articula pelvis"]},
{nombre:"Calcáneo", img:"https://d30s4oigopvds.cloudfront.net/taxon-images/hindfoot/hindfoot_0-xlarge.png", caracteristicas:["talon","soporta peso caminar"]},
{nombre:"Astrágalo", img:"https://cerebriti.b-cdn.net/uploads/9bf2facf5b5874c405be6ae3e472f74c.png", caracteristicas:["conecta pie pierna","articula tibia perone"]},
{nombre:"Parietal", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Parietal%20Bone%20(Right).webp", caracteristicas:["par superior craneo","sutura coronal"]},
{nombre:"Temporal", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Temporal%20Bone%20(Right).webp", caracteristicas:["oido interno","apofisis mastoides"]},
{nombre:"Maxilar", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Viscerocranium/3D%20Model%20of%20Maxilla%20(Left).webp", caracteristicas:["paladar duro","alveolos dientes"]},
{nombre:"Vómer", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Viscerocranium/3D%20Model%20of%20Palatine%20Bone%20(Left).webp", caracteristicas:["tabique nasal","inferior cavidad nasal"]},
{nombre:"Ilion", img:"https://cdn1.imaios.com/i/imaios-images/web/images/eanatomy/modules/mi-anatomie/images/v2/e8cff409d27d93d1069f9fb3bcf08a5aa4afd4669267dc55fb7eae2c6d70aa81?ar=640:670&bg=FFFFFF&fit=crop&obm=1&oi=aHR0cHM6Ly9jZG4xLmltYWlvcy5jb20vaS9pbWFpb3MtaW1hZ2VzL3dlYi9pbWFnZXMvZWFuYXRvbXkvbW9kdWxlcy9taS1hbmF0b21pZS9pbWFnZXMvdjIvNTNjODU3M2QyYjM0M2Q0NmFjYmU2NTdlZTA2N2U2NTIyZjU3YThiN2JlZWZkMmI4NjFkZTZiN2JkOTNjMjBiYw&p=NzgyLDY0Mg&t=SHVlc28gaWxpb24&tx=782&ty=642&w=350&wk=1&s=fa714bd1c72c0b15b226d97f15eacc92 ", caracteristicas:["superior coxal","sacroiliaca"]},
{nombre:"Isquion", img:"https://cdn1.imaios.com/i/imaios-images/web/images/eanatomy/modules/mi-anatomie/images/v2/e8cff409d27d93d1069f9fb3bcf08a5aa4afd4669267dc55fb7eae2c6d70aa81?ar=640:670&bg=FFFFFF&fit=crop&obm=1&oi=aHR0cHM6Ly9jZG4xLmltYWlvcy5jb20vaS9pbWFpb3MtaW1hZ2VzL3dlYi9pbWFnZXMvZWFuYXRvbXkvbW9kdWxlcy9taS1hbmF0b21pZS9pbWFnZXMvdjIvNTNjODU3M2QyYjM0M2Q0NmFjYmU2NTdlZTA2N2U2NTIyZjU3YThiN2JlZWZkMmI4NjFkZTZiN2JkOTNjMjBiYw&p=NDkyLDgzMA&t=SHVlc28gaXNxdWlvbg&tx=492&ty=830&w=350&wk=1&s=c3b51556506b0861c0382f15cedac1b5 ", caracteristicas:["posteroinferior coxal","soporta sentado"]},
{nombre:"Pubis", img:"https://cdn1.imaios.com/i/imaios-images/web/images/eanatomy/modules/mi-anatomie/images/v2/e8cff409d27d93d1069f9fb3bcf08a5aa4afd4669267dc55fb7eae2c6d70aa81?ar=640:670&bg=FFFFFF&fit=crop&obm=1&oi=aHR0cHM6Ly9jZG4xLmltYWlvcy5jb20vaS9pbWFpb3MtaW1hZ2VzL3dlYi9pbWFnZXMvZWFuYXRvbXkvbW9kdWxlcy9taS1hbmF0b21pZS9pbWFnZXMvdjIvNTNjODU3M2QyYjM0M2Q0NmFjYmU2NTdlZTA2N2U2NTIyZjU3YThiN2JlZWZkMmI4NjFkZTZiN2JkOTNjMjBiYw&p=ODMwLDExMTQ&t=SHVlc28gcHViaXM&tx=830&ty=1114&w=350&wk=1&s=3ca6a866de37a050f015b4f2a7abbb47 ", caracteristicas:["anterior coxal","sinfisis pubica"]},
{nombre:"Cóccix", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Vertebral%20column/3D%20Model%20of%20Coccygeal%20Bone%20(Coccyx).webp", caracteristicas:["ultimo columna","vertebras pequenas"]},
{nombre:"Etmoides", img:"https://storage.googleapis.com/dev_resources_voka_io_303011/3d-atlas/Systemic/Neurocranium/3D%20Model%20of%20Sphenoidal%20Bone.webp", caracteristicas:["base craneo","entre orbitas"]}
]
};


function seleccionarCategoria(cat){
categoria=cat;
personajes=datos[cat];
document.getElementById("inicio").classList.add("oculto");
document.getElementById("modo").classList.remove("oculto");
}

function modoBot(){
    document.getElementById("modo").classList.add("oculto");
    document.getElementById("juego").classList.remove("oculto");

    cartaBot = personajes[Math.floor(Math.random()*personajes.length)];

    let cartasDisponibles = personajes.filter(p => p.nombre !== cartaBot.nombre);
    let miCarta = cartasDisponibles[Math.floor(Math.random() * cartasDisponibles.length)];
    document.getElementById("miCarta").innerText = miCarta.nombre;

    generarTablero();
    cargarPreguntas();
}

function crearSala() {
    const salaId = Math.random().toString(36).substring(2, 8);
    db.collection("salas").doc(salaId).set({
        categoria: categoria,
        jugadores: [],
        estado: "esperando" 
    }).then(() => {
        alert("Sala creada: " + salaId + "\nComparte este código con tu amigo");
        unirseSala(salaId); 
    }).catch(err => console.error(err));
}

function unirseSala(codigo = null) {
    let salaId = codigo;
    if (!salaId) {
        salaId = prompt("Ingresa el código de la sala:");
        if (!salaId) return;
    }

    const salaRef = db.collection("salas").doc(salaId);
    salaRef.get().then(doc => {
        if (!doc.exists) {
            alert("Sala no encontrada");
            return;
        }

        const salaData = doc.data();
        if (salaData.jugadores.length >= 2) {
            alert("Sala llena");
            return;
        }

        salaRef.update({
            jugadores: firebase.firestore.FieldValue.arrayUnion("jugador1") 
        }).then(() => {
            alert("¡Te uniste a la sala! Esperando al otro jugador...");
        });
    }).catch(err => console.error(err));
}

function generarTablero(){
    const tablero=document.getElementById("tablero");
    tablero.innerHTML="";

    personajes.forEach(p=>{
        const div=document.createElement("div");
        div.classList.add("carta");

        div.innerHTML=`
        <div class="carta-inner">
          <div class="carta-front">
            <img src="${p.img}">
            <p>${p.nombre}</p>
          </div>
          <div class="carta-back">Eliminada</div>
        </div>
        `;
        tablero.appendChild(div);
    });
}

function cargarPreguntas(){
const select=document.getElementById("listaPreguntas");
select.innerHTML="";
let setPreguntas=new Set();

personajes.forEach(p=>{
p.caracteristicas.forEach(c=>setPreguntas.add(c));
});

setPreguntas.forEach(p=>{
let op=document.createElement("option");
op.value=p;
op.textContent="¿Tiene "+p+"?";
select.appendChild(op);
});
}
function hacerPregunta(){
    let pregunta = document.getElementById("listaPreguntas").value;
    const tablero = document.getElementById("tablero");

    alert(cartaBot.caracteristicas.includes(pregunta) ? "✅ Sí" : "❌ No");

    Array.from(tablero.children).forEach(cartaDiv => {
        const nombre = cartaDiv.querySelector(".carta-front p").innerText;
        const personaje = personajes.find(p => p.nombre === nombre);

        let eliminar = false;
        if(cartaBot.caracteristicas.includes(pregunta)){
            if(!personaje.caracteristicas.includes(pregunta)) eliminar = true;
        } else {
            if(personaje.caracteristicas.includes(pregunta)) eliminar = true;
        }

        if(eliminar){
            cartaDiv.classList.add("flipped");
        }
    });
}

function volverInicio(){
if(confirm("¿Seguro que deseas salir?")){
location.reload();
}
}

function reiniciar(){
if(confirm("¿Seguro que deseas reiniciar?")){
modoBot();
}
}