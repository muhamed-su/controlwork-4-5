import Quiz from './components/Quiz'

function App() {
  return (
    <div className="app">
      <Quiz
        question="Какой язык используется в React?"
        answers={['Python', 'JavaScript', 'C++', 'PHP']}
        correctAnswer="JavaScript"
      />
    </div>
  )
}

export default App