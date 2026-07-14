import React, { useContext, useState, createContext } from "react";
import { getNovel, getNovelById } from "../database/data";

const MyNovelsContext = createContext(null);

export default function MyNovelsProvider({ children }) {
  const [myNovels, setMyNovels] = useState([]);
  const [action, setAction] = useState(false);
  const [addNovel, setaddNovel] = useState(false);

  function updateMyNovels(id) {
    
    const novel = getNovelById(id);
    const existing = myNovels.find((e) => e.id === id);
    !existing
      ? setMyNovels([
          ...myNovels,
          {
            id: novel.id,
            title: novel.title,
            text: novel.text,
            volumeNumber: novel.volumeNumber,
            image: novel.image,
          },
        ])
      : alert("this novel already exist in your novels list");
  }

  return (
    <MyNovelsContext.Provider
      value={{
        myNovels,
        updateMyNovels,
        action,
        setAction,
        addNovel,
        setaddNovel,
      }}
    >
      {children}
    </MyNovelsContext.Provider>
  );
}

export function useMyNovels() {
  const context = useContext(MyNovelsContext);
  return context;
}
