'use client'

import { useState } from "react";
import { SelectedSong } from "./constants";
import { Introduction } from "./intro";
import { Collection, SongPreview } from "./collection";

export default function Home() {
  const [selectedSong, setSelectedSong] = useState<SelectedSong | null>(null);

  return (
    <>
      <div className="jumbo w-full -top-1/2 bg-center h-screen fixed opacity-50 pointer-events-none z-0" />
      <div className="relative z-10 grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-[32px] row-start-2 items-center">
          <Introduction />
          <Collection setSelectedSong={setSelectedSong} />

          {selectedSong && <SongPreview selectedSong={selectedSong} setSelectedSong={setSelectedSong}/>}
        </main>
      </div>
    </>
  );
}
