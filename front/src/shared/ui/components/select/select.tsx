import styles from "./select.module.css"
import { SelectProps } from "./select.types"


export function SelectNew(props: SelectProps){
    const { label, registerData, inputType, className, width, error, options, disabled, ...attributes } = props
    return (
        <label className = {styles.inputLabelBlock} style = {{width: `${width}px`}}>
            {props.label}
            <input type="text" 
                name = "Warehouses"
                className = {`${className} ${styles.inputGenericStyles} ${error? styles.errorInputGen:""}`} 
                {...registerData} 
                {...attributes}
                list = {(label.split(" ")).join("_")}/>
            <datalist id = {(label.split(" ")).join("_")}>
                {options.map((el) => <option value = {el} key = {el}/>)}
            </datalist>
            {error && (<p className = {styles.errorInputText}>{error}</p>)}
        </label>
    )
}