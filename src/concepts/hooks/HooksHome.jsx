import StateWithProps from "./statewithProps/StateWithProps";
import UseEffectTask1 from "./useeffectHook/tasks/UseEffectTask1";
import UseEffectHookHome from "./useeffectHook/UseEffectHookHome";
import UseReFHook from "./userefhook/UseRefHook";
import UseRefHookTask1 from "./userefhook/userefhooktask/UseRefHookTask1";
import UseStateHook from "./usestatehook/UseStateHook";
import UserStateCase1 from "./usestatehook/useStateHooktask/UserStateCase1";
import UserStateTask2 from "./usestatehook/useStateHooktask/UserStateTask2";
import UseStateTask1 from "./usestatehook/useStateHooktask/UseStateTask1";
import UserStateTask3 from "./usestatehook/useStateHooktask/UseStateTask3";

const HooksHome=()=>{
    return(
        <div className="hookshome">
            {/* <UseStateHook/> */}
           {/* <UseStateTask1/> */}
           {/* <UserStateCase1/> */}
           {/* <UserStateTask3/> */}

           {/* <StateWithProps/>   */}
           {/* <UserStateTask3/> */}
           {/* <UseReFHook/> */}
           {/* <UseRefHookTask1/> */}
           {/* <UseEffectHookHome/> */}
           {/* <UseRefHookTask1/> */}

           <UseEffectTask1/>

        </div>
    )
}
export default HooksHome;