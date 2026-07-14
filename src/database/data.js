export const novelsDatabase = [
  {
    id: 1,
    title: "The Great Adventure",
    text: ".",
    volumeNumber: 1,
    image: "https://picsum.photos/300/400?random=1"
  },
  {
    id: 2,
    title: "The Mystery Unfolds",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    volumeNumber: 2,
    image: "https://picsum.photos/300/400?random=2"
  },
  {
    id: 3,
    title: "The Final Chapter",
    text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    volumeNumber: 3,
    image: "https://picsum.photos/300/400?random=3"
  }
];



export  function getNovel(){
 return novelsDatabase;
}

export  function getNovelById(id){
  return novelsDatabase.find((novel)=>novel.id===Number(id));
}