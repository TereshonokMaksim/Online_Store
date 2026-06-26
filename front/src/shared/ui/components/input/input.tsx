import { useState } from "react"
import styles from "./input.module.css"
import { InputProps } from "./input.types"
import { VECTORS } from "../../vectors"


export function Input(props: InputProps){
    const { label, registerData, inputType, className, width, error, type, ...attributes } = props
    const [currentInputType, setInputType] = useState<string>(inputType ? inputType : "text")
    const [isEyeOpened, setIsEyeOpened] = useState<boolean>(false)
    let vec = VECTORS.EyeClosedVector
    if (isEyeOpened) vec = VECTORS.EyeOpenVector
    return (
        <label className = {styles.inputLabelBlock} style = {{width: `${width}px`}}>
            {props.label}
            <input 
                type = {currentInputType} 
                className = {`${className} ${styles.inputGenericStyles} ${error? styles.errorInputGen:""}`} 
                {...registerData} 
                {...attributes}
            />
            {inputType === "password" && (
                isEyeOpened ? <VECTORS.EyeOpenVector className = {styles.inputEyeThingy} onClick = {() => {setInputType("password"); setIsEyeOpened(false)}}/>
                : <VECTORS.EyeClosedVector className = {styles.inputEyeThingy} onClick = {() => {setInputType("text"); setIsEyeOpened(true)}}/>)}
            {error && (<p className = {styles.errorInputText}>{error}</p>)}
        </label>
    )
}