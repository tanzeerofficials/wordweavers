const displayLoadingSpinner = () => {
  const spinner = document.getElementById("loadingSpinner");
  const LessonContainer = document.getElementById("lessonLabelContainer");
  spinner.classList.remove("hidden");
  LessonContainer.classList.add("hidden");
};
const hideLoadingSpinner = () => {
  const spinner = document.getElementById("loadingSpinner");
  const LessonContainer = document.getElementById("lessonLabelContainer");
  spinner.classList.add("hidden");
  LessonContainer.classList.remove("hidden");
};
const LoadLessonLabel = async () => {
  displayLoadingSpinner();
  const data = await fetch(
    "https://openapi.programming-hero.com/api/levels/all"
  );
  const labelData = await data.json();
  displayLessonLabel(labelData.data);
};
const displayLessonLabel = (lessonNames) => {
  const LessonContainer = document.getElementById("lessonLabelContainer");
  lessonNames.forEach((lessonName) => {
    const btn = document.createElement("button");
    btn.id = `btn-${lessonName.level_no}`;
    btn.className = "btn btn-sm btn-primary btn-outline my-2 mx-2 lessonBtn";
    btn.innerHTML = `<img class="w-4 h-4" src="./assets/fa-book-open.png" alt=""> Lesson-${lessonName.level_no}
`;
    btn.addEventListener("click", (event) => {
      getLessonData(lessonName.level_no);
    });
    LessonContainer.appendChild(btn);
  });
  hideLoadingSpinner();
};
const handleActiveBtn = (btnId) => {
  const clickedBtn = document.getElementById(`btn-${btnId}`);
  handleInactiveBtn();
  clickedBtn.classList.remove("btn-outline");
  clickedBtn.classList.add("btn-primary");
};
const handleInactiveBtn = () => {
  const inactiveBtns = document.querySelectorAll(".lessonBtn");
  inactiveBtns.forEach((inactiveBtn) => {
    inactiveBtn.classList.add("btn-outline");
  });
};
const getLessonData = async (levelNo) => {
  handleActiveBtn(levelNo);
  const data = await fetch(
    `https://openapi.programming-hero.com/api/level/${levelNo}`
  );
  const lessonDetails = await data.json();
  displayLessonData(lessonDetails.data);
};
const displayLessonData = (lessons) => {
  const lessonTextContainer = document.getElementById("lesson-text-container");
  const lessonText = document.getElementById("lesson-text");
  const VocabContainer = document.getElementById("vocabularyContainer");
  VocabContainer.innerHTML = ``;

  if (lessons.length == 0) {
    lessonTextContainer.classList.remove("hidden");
    lessonText.innerText = "Currently this lesson is empty! Try Later.";
    VocabContainer.classList.add("hidden");
    return;
  }
  lessonTextContainer.classList.add("hidden");
  VocabContainer.classList.remove("hidden");

  lessons.forEach((lesson) => {
    const vocabCard = document.createElement("div");
    vocabCard.className = "card w-80 bg-base-100 card-xl shadow-sm text-center";
    vocabCard.innerHTML = `<div class="card-body ">
            <p class="font-bold">${lesson.word}</p>
            <p class="text-sm">
              Meaning / Pronunciation
            </p>
            <p>
              ${lesson.meaning} / ${lesson.pronunciation}
            </p>
            <div class="justify-between card-actions mt-4">
              
              <button onclick="getWordDetails(${lesson.id})" class="btn btn-sm btn-soft">
            <img
              class="w-4 h-4"
              src="./assets/info.png"
              alt="faq btn"
            />
          </button>
              <button onclick="getSavedWord(${lesson.id})" class="btn btn-sm btn-soft">
            <img
              class="w-4 h-4"
              src="./assets/heart-shape-outline.png"
              alt="faq btn"
            />
          </button>
            </div>
          </div>`;
    VocabContainer.appendChild(vocabCard);
  });
};
const getWordDetails = async (id) => {
  const wordData = await fetch(
    `https://openapi.programming-hero.com/api/word/${id}`
  );
  const wordDetailsData = await wordData.json();
  displaywordDetails(wordDetailsData.data);
};
const displaywordDetails = (wordDetails) => {
  const modal = document.getElementById("word_details_modal");
  const modalContainer = document.getElementById("modalContainer");
  modal.showModal();
  modalContainer.innerHTML = `
          <div class="bg-slate-50 shadow-md p-5">
              <div>
                <h3 class="text-lg font-bold">
                  ${wordDetails.word} (<img
                    class="w-4 h-4 inline"
                    src="./assets/microphone-black-shape.png"
                    alt=""
                  />: ${wordDetails.pronunciation} )
                </h3>
                <p class="py-3 text-sm font-bold">Meaning</p>
                <p class="text-sm">${wordDetails.meaning}</p>
                <p class="py-3 text-sm font-bold">Example</p>
                <p class="text-sm">${wordDetails.sentence}</p>
              </div>
              <div>
                <p class="py-3 text-sm font-bold">Synonyms</p>
                <div class="flex gap-2">
                  <p class="py-2 px-4 rounded-sm  bg-[#d6eaff]">${wordDetails.synonyms[0]}</p>
                  <p class="py-2 px-4 rounded-sm bg-[#d6eaff]">${wordDetails.synonyms[1]}</p>
                  <p class="py-2 px-4 rounded-sm bg-[#d6eaff]">${wordDetails.synonyms[2]}</p>
                </div>
            </div>
          </div>
          <div class="modal-action">
            <form method="dialog">
              <!-- if there is a button in form, it will close the modal -->
              <button class="btn btn-primary">Complete Learning</button>
            </form>
          </div>
  
  `;
  console.log(wordDetails);
};
const getSavedWord = (id) => {
  const preSavedWordsJson = localStorage.getItem("savedWord");
  if (!preSavedWordsJson) {
    const savedWordId = [];
    savedWordId.push(id);
    const wordIdString = JSON.stringify(savedWordId);
    localStorage.setItem("savedWord", wordIdString);
  } else {
    const preSavedWordIdList = JSON.parse(preSavedWordsJson);
    if (preSavedWordIdList.includes(id)) {
      return;
    }
    preSavedWordIdList.unshift(id);
    const wordIdString = JSON.stringify(preSavedWordIdList);
    localStorage.setItem("savedWord", wordIdString);
  }
};

LoadLessonLabel();
