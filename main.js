const button = document.getElementById("parseButton");
const textarea = document.getElementById("htmlString");

function parseCourseraQuestions(rootElement) {
  const blocks = rootElement.querySelectorAll(".css-1erl2aq");
  const result = [];

  blocks.forEach((block) => {
    const questionContainer = block.querySelector(
      '[id^="prompt-"] [data-testid="cml-viewer"]'
    );

    if (!questionContainer) return;

    const questionText = questionContainer.innerText.trim();

    const answerType = /select all|choose all/i.test(questionText)
      ? "multiple"
      : "single";

    const variantEls = block.querySelectorAll(".rc-Option");

    const answerVariants = Array.from(variantEls).map((el) => {
      const textEl = el.querySelector('[data-testid="cml-viewer"]');
      return textEl ? textEl.innerText.trim() : "";
    });

    result.push({
      question: questionText,
      answerType,
      answerVariants,
    });
  });

  return result;
}

const parser = new DOMParser();

button.addEventListener("click", () => {
  const htmlString = textarea.value;
  const doc = parser.parseFromString(htmlString, "text/html");

  const questions = parseCourseraQuestions(doc);
  console.log(questions);
});
