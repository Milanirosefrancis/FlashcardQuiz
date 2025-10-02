let flashcards = [
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "2 + 2 equals what?", answer: "4" },
    { question: "What color is the sky?", answer: "Blue" }
  ];
  
  let quizIndex = 0;
  let score = 0;
  
  function addFlashcard() {
    const question = document.getElementById('question').value.trim();
    const answer = document.getElementById('answer').value.trim();
  
    if (question && answer) {
      flashcards.push({ question, answer });
      showFlashcards();
      document.getElementById('question').value = '';
      document.getElementById('answer').value = '';
    } else {
      alert("Please enter both a question and an answer.");
    }
  }
  
  function showFlashcards() {
    const container = document.getElementById('flashcards');
    container.innerHTML = '';
    
    flashcards.forEach(card => {
      container.innerHTML += `
        <div class="flashcard">
          <strong>Q:</strong> ${card.question}<br>
          <strong>A:</strong> ${card.answer}
        </div>
      `;
    });
  }
  
  function startQuiz() {
    quizIndex = 0;
    score = 0;
    showQuizQuestion();
  }
  
  function showQuizQuestion() {
    const quizDiv = document.getElementById('quiz');
    
    if (quizIndex >= flashcards.length) {
      quizDiv.innerHTML = `<h3>✅ Quiz Finished!</h3><p>Your Score: <strong>${score}/${flashcards.length}</strong></p>`;
      return;
    }
  
    const currentCard = flashcards[quizIndex];
    quizDiv.innerHTML = `
      <p><strong>Q:</strong> ${currentCard.question}</p>
      <input type="text" id="userAnswer" placeholder="Type your answer here">
      <button onclick="checkAnswer()">Submit</button>
    `;
  }
  
  function checkAnswer() {
    const userAnswer = document.getElementById('userAnswer').value.trim().toLowerCase();
    const correctAnswer = flashcards[quizIndex].answer.trim().toLowerCase();
    
    if (userAnswer === correctAnswer) {
      alert("🎉 Correct!");
      score++;
    } else {
      alert("❌ Wrong! The correct answer was: " + flashcards[quizIndex].answer);
    }
  
    quizIndex++;
    showQuizQuestion();
  }
  
  // Show flashcards when page loads
  window.onload = showFlashcards;
  