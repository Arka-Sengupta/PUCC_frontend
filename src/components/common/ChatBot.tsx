import { useState } from "react";
import "../../assets/styles/ChatBot.css"
import { CiChat1 } from "react-icons/ci";
const ChatBot:React.FC  = ()=>{
    const [SelectedChat, SetSelectedChat] = useState();
    return(
        <div className="chatbot-container">
            <div className="chatbot-outer-interface">
                <button className="custom-chat-button" title="chat and FaQs">
                    <CiChat1 size={28}/>
                </button>
            </div>
        </div>
    );
}
export default ChatBot;