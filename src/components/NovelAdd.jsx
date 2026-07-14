import React from "react";
import NovelCard from "./NovelCard";
import { getNovel } from "../database/data";
import { useMyNovels } from "../context/myNovelsContext";
export default function NovelAdd() {
  const novelsList = getNovel();
  const { updateMyNovels, setaddNovel } = useMyNovels();
  function clickHandeling() {

  }
  return (
    <div className="novel-add-content">
      <div className="novels-list">
        {novelsList.map((novel) => (
          <NovelCard key={novel.id} novel={novel} onClick={()=>{
            updateMyNovels(novel.id),setaddNovel(false);
          }} />
        ))}
      </div>
    </div>
  );
}
