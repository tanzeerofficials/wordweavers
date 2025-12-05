const loadSavedWords = async () => {
  const savedWordIdListJson = localStorage.getItem("savedWord");
  const savedWordIdList = JSON.parse(savedWordIdListJson);
  if(savedWordIdList.length==0){
    const showEmpty=document.getElementById('emptyWordList');
    showEmpty.classList.remove('hidden');
    return;
  }
  savedWordIdList.forEach(async (wordId) => {
    const loadSavedWordData = await fetch(
      `https://openapi.programming-hero.com/api/word/${wordId}`
    );
    const savedWordData = await loadSavedWordData.json();
    displaySavedWords(savedWordData.data);
  });
};
const displaySavedWords = (wordData) => {
  const wordContainer = document.getElementById("savedWordListContainer");
  const vocabCard = document.createElement("div");
  vocabCard.className = "card  bg-base-100 card-xl shadow-sm text-center";
  vocabCard.innerHTML = `<div class="card-body place-items-center">
            <p class="font-bold">${wordData.word}</p>
            <p class="text-sm">
              Meaning / Pronunciation
            </p>
            <p>
              ${wordData.meaning} / ${wordData.pronunciation}
            </p>
            <div class="justify-between card-actions ">
              
              <div>
                <p class="py-3 text-sm font-bold">Synonyms</p>
                <div class="flex gap-2 ">
                  <p class="py-2 px-4 rounded-sm  bg-[#d6eaff]">${wordData.synonyms[0]}</p>
                  <p class="py-2 px-4 rounded-sm bg-[#d6eaff]">${wordData.synonyms[1]}</p>
                  <p class="py-2 px-4  rounded-sm bg-[#d6eaff]">${wordData.synonyms[2]}</p>
                </div>
            </div>
            
         </div>
         <div class="mt-3 w-full">
         <button type="submit" onclick="handleDelete(${wordData.id},'${wordData.word}')"  class="btn w-full">
            <img
              class="w-4 h-4"
              src="./assets/trash.png"
              alt="faq btn"
            /> Delete From Savelist
          </button>
          </div>
        </div>`;
  wordContainer.appendChild(vocabCard);
};
const handleDelete = (wordId,word) => {
  const userConfirmed = confirm(`Remove "${word}" from WordList?`);
  if (userConfirmed) {
    const savedWordIdListJson = localStorage.getItem("savedWord");
    const savedWordIdList = JSON.parse(savedWordIdListJson);
    console.log(savedWordIdList);
    const deltedWordIndex = savedWordIdList.indexOf(wordId);
    savedWordIdList.splice(deltedWordIndex, 1);
    newListJson = JSON.stringify(savedWordIdList);
    localStorage.setItem("savedWord", newListJson);
    window.location.reload();
  } else {
    return;
  }
};
loadSavedWords();
