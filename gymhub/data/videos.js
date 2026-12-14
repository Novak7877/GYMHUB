/* ==========================================================
   GYMHUB – la liste de tes vidéos
   ----------------------------------------------------------
   Pour ajouter une vidéo :
   1. Mets le fichier dans le dossier  videos/
   2. Mets sa miniature (jpg) dans le dossier  thumbnails/
   3. Copie un bloc { ... } dans "videos" ci-dessous
      (la page admin.html écrit ce bloc pour toi)
   Le site se met à jour tout seul : accueil, lecteur, hashtags.
   ========================================================== */
window.GYMHUB = {

  /* Les personnes qui publient. "avatar" = photo de profil (ex : "assets/avatars/novak.jpg").
     Laisse "" pour afficher une pastille jaune avec l’initiale. */
  creators: [
     { id: "novak", name: "Novak", avatar: "" },
  { id: "antoineb", name: "AntoineB", avatar: "assets/avatars/AntoineB.png" },
  ],

  /* Les vidéos. La plus récente (date) apparaît en premier. */
  videos: [
    {
      id: "premiere-video",
      title: "Anoitne arrache salement 160kg",
      file: "videos/premiere-video.mp4",
      poster: "thumbnails/BBL.png",
      creator: "antoineb",
      tags: ["#deadlift", "#hardcore", "#gym"],
      date: "2026-12-14",
      description: ""
    },
    {
      id: "le-grand-antoine-passe-les-150-chill",
      title: "Le grand Antoine passe les 150 chill",
      file: "videos/VID_20261213_160820.mp4",
      poster: "thumbnails/yee.png",
      creator: "antoineb",
      tags: ["#GrandMalade","#Deadlift","#Goat","#150"],
      date: "2026-12-14",
      description: "Easy la team ! Abonnez vous et achetez ma formation #ChuiMeilleurQueVous"
    }
  ],

  /* Les zones vertes de la page vidéo (gauche et droite).
     Types possibles :
       { type: "image", src: "assets/pub1.jpg", lien: "https://…" }
       { type: "video", src: "assets/pub2.mp4", lien: "https://…" }   (courte vidéo, sans son)
       { type: "texte", titre: "…", texte: "…", lien: "https://…" }
     Plusieurs éléments par zone : ils défilent automatiquement. */
  ads: {
    left: [
      { type: "image", src: "assets/SupBr.png", }
    ],
    right: [
      { type: "image", src: "assets/Mrd.png", },
      { type: "image", src: "assets/Msk.png", }
    ]
  }
};
