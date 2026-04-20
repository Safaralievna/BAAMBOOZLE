import { useDispatch, useSelector } from "react-redux";
import './questions.css'
import QuestionModal from "./QuestionModal";
import { setSelectedQuestion } from "../redux/gameSlice";

export default function Questions() {
    const questions = useSelector((state) => state.game.questions);
    const selectedQuestion = useSelector((state) => state.game.selectedQuestion);
    const dispatch = useDispatch();

    return (
        <div className="questionContainer">
            {questions.map((question, index) => (
                <div
                    key={question.id}
                    className="questionCard"
                    onClick={() => dispatch(setSelectedQuestion(question))}
                >
                    <h1>{index + 1}</h1>
                </div>
            ))}
            {selectedQuestion && <QuestionModal />}
        </div>
    );
}