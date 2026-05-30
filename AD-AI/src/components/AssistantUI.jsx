import VoiceButton from "./VoiceButton";

function AssistantUI() {
    return (
        <div className="assistant-container">

            <div className="ai-circle">
                <div className="inner-circle"></div>
            </div>

            <h2>Hello Nitish 👋</h2>

            <p>
                I am AD Assistant.
                Your intelligent assistant.
            </p>

            <VoiceButton />

        </div>
    );
}

export default AssistantUI;