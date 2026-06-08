import { useState } from 'react'

function Quiz({ question, answers, correctAnswer }) {
  const [message, setMessage] = useState('')
  const [messageColor, setMessageColor] = useState('')

  function checkAnswer(answer) {
    if (answer === correctAnswer) {
      setMessage('ПРАВИЛЬНО!')
      setMessageColor('green')
    } else {
      setMessage('НЕПРАВИЛЬНО!')
      setMessageColor('red')
    }
  }

  return (
    <div className="quiz">
      <h2>{question}</h2>

      <div className="answers">
        {answers.map((answer, index) => (
          <button key={index} onClick={() => checkAnswer(answer)}>
            {answer}
          </button>
        ))}
      </div>

      <h2 style={{ color: messageColor }}>{message}</h2>
    </div>
  )
}

export default Quiz