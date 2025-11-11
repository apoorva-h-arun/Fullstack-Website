import "react"
import {useState} from "react"

export function MCQChallenge ({challenge, showExplanation = false}) {
    const [selectedOption, setSelectedOption] = useState(null)
    const [shouldShowExplanation, setshouldShowExplanation] = useState(showExplanation)
    const options = typeof challenge.options === "string" ? JSON.parse(challenge.options) : challenge.options
    const handleOptionSelect = (index) => {
        if (selectedOption !== null) return;
        setSelectedOption(index)
        setshouldShowExplanation(true)
    }
    return <></>
}