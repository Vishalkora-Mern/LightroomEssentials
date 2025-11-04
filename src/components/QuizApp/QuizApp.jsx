import React from 'react'
import ScoreBox from './features/ScoreBox'
import QuizArea from './features/QuizArea'

const QuizApp = () => {
    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between mb-3">
                <h3>Quiz App</h3>
                <ScoreBox />
            </div>
            <QuizArea />
        </div>
    )
}

export default QuizApp
