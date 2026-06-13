import { useReducer } from 'react'

const initialState = {
  questions: [
    {
      id: 1,
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
      answer: 'Canberra',
    },
    {
      id: 2,
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      answer: 'Mars',
    },
    {
      id: 3,
      question: 'Who wrote "Romeo and Juliet"?',
      options: ['Dickens', 'Shakespeare', 'Hemingway', 'Tolstoy'],
      answer: 'Shakespeare',
    },
    {
      id: 4,
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
      answer: 'Pacific',
    },
  ],
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION':
      return { ...state, selectedOption: action.payload }
    case 'NEXT_QUESTION': {
      const current = state.questions[state.currentQuestion]
      const isCorrect = state.selectedOption === current.answer
      const newScore = isCorrect ? state.score + 1 : state.score
      const isLast = state.currentQuestion + 1 === state.questions.length
      return {
        ...state,
        score: newScore,
        selectedOption: '',
        currentQuestion: isLast
          ? state.currentQuestion
          : state.currentQuestion + 1,
        showScore: isLast ? true : state.showScore,
      }
    }
    case 'RESTART_QUIZ':
      return { ...initialState }
    default:
      return state
  }
}

function QuestionBank() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { questions, currentQuestion, selectedOption, score, showScore } = state

  const handleOptionSelect = (option) => {
    dispatch({ type: 'SELECT_OPTION', payload: option })
  }

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' })
  }

  const handleRestartQuiz = () => {
    dispatch({ type: 'RESTART_QUIZ' })
  }

  const question = questions[currentQuestion]

  return (
    <div className="card">
      <h3>2. Question Bank (useReducer)</h3>
      {showScore ? (
        <div>
          <p>
            You scored <strong>{score}</strong> out of {questions.length}
          </p>
          <button onClick={handleRestartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div>
          <p className="muted small">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <p>
            <strong>{question.question}</strong>
          </p>
          <div className="options">
            {question.options.map((option) => (
              <button
                key={option}
                className={selectedOption === option ? 'selected' : ''}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            disabled={!selectedOption}
            onClick={handleNextQuestion}
            style={{ marginTop: '12px' }}
          >
            {currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
          </button>
        </div>
      )}
    </div>
  )
}

export default QuestionBank
