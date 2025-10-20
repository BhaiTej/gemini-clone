import { createContext, useEffect, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input,setInput]=useState("");
  const [recentPrompt,setRecentPrompt]=useState("");
  const [prevPrompt,setPrevPrompt]=useState([]);
  const [showResult,setShowResult]=useState(false); // Changed from "" to false
  const [loading, setLoading] = useState(false);
  const [resultdata, setResultData] = useState("");
 
  const delayPara=(index,nextword)=>{
    setTimeout(function (){
        setResultData(prev=>prev+nextword);
    },75*index)
  }
  const newChat=()=>{
    setLoading(false)
    setShowResult(false)

  }

  const onSent = async (prompt) => {
    if (!input.trim()) return; // Prevent empty requests
    
    setResultData("")
    setLoading(true)
    setShowResult(true)
    setRecentPrompt(input)
    setPrevPrompt(prev=>[...prev,input])
    
    try {
      const response = await runChat(input)
      let responseArray=response.split("**");
      let newResponse="";
      for (let i=0;i<responseArray.length;i++){
        if(i === 0 || i%2!==1){
            newResponse+=responseArray[i];
        }
        else{
            newResponse+="<b>"+responseArray[i]+"</b>";
        }

      }
      let newResponse2=newResponse.split("*").join("</br>");
      let newResponseArray=newResponse2.split(" ");
      for(let i=0 ;i<newResponseArray.length;i++){
        const nextword=newResponseArray[i];
        delayPara(i,nextword+" ")
      }

    } catch (error) {
      setResultData("Error: Failed to get response from Gemini")
    } finally {
      setLoading(false)
      setInput("")
    }
  };

  // Optional: Remove or keep this useEffect based on your needs
  useEffect(() => {
    // onSent("What is React JS?"); // Comment out if you don't want auto-load
  }, []);

  const contextValue = {
    prevPrompt,
    setPrevPrompt,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultdata,
    input,
    setInput,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;