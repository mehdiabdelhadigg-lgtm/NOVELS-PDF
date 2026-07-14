import React, { useState } from "react";
import { getNovel } from "../database/data";
import NovelCard from "../components/NovelCard";
import NovelAdd from "../components/NovelAdd";
import { useMyNovels } from "../context/myNovelsContext";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const { myNovels, updateMyNovels, addNovel, setaddNovel, action, setAction } =
    useMyNovels();
  const navigate = useNavigate();
  return (
    <div className="page">
      <div className="home-container">
        {addNovel && (
          <div className="novel-add-modal">
            <NovelAdd />
          </div>
        )}
        <div className="novels-list">
          {myNovels.map((novel) => (
            <NovelCard
              key={novel.id}
              novel={novel}
              onClick={() => {
                navigate(`/reading/${novel.id}`);
                
              }}
            />
          ))}
        </div>
        <button
          className=" btn btn-primary btn-add"
          onClick={() => {
            setaddNovel(true);
          }}
        >
          Add a new novel
        </button>
      </div>
    </div>
  );
}
