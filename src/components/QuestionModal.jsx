import { useDispatch, useSelector } from 'react-redux'
import {
    setSelectedQuestion,
    showAnswer,
    markAsCorrect,
    markAsWrong
} from '../redux/gameSlice';

export default function QuestionModal() {
    const selectedQuestion = useSelector(state => state.game.selectedQuestion)
    const show = useSelector(state => state.game.showAnswer)
    const currentTeam = useSelector(state => state.game.currentTeam)
    const teams = useSelector(state => state.game.teams)

    const dispatch = useDispatch();

    return (
        <div className='questionModal'>

            <h5
                className='closeBtn'
                onClick={() => dispatch(setSelectedQuestion(null))}
            >
                X
            </h5>

            <div className='modalContent'>
                <h2>{teams[currentTeam].name} Turn</h2>

                <h1>{selectedQuestion.text}</h1>

                <h3>{selectedQuestion.points} Points</h3>

                {!show && (
                    <button
                        className='showAnswerBtn'
                        onClick={() => dispatch(showAnswer())}
                    >
                        Show Answer
                    </button>
                )}

                {show && (
                    <>
                        <h2 className='answer'>
                            {selectedQuestion.answer}
                        </h2>

                        <div className='buttons'>
                            <button
                                className='correct'
                                onClick={() => dispatch(markAsCorrect())}
                            >
                                Correct
                            </button>

                            <button
                                className='wrong'
                                onClick={() => dispatch(markAsWrong())}
                            >
                                Wrong
                            </button>
                        </div>
                    </>
                )}
            </div>

        </div>
    )
}