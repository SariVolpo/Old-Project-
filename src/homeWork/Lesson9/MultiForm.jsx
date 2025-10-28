import React, { useState } from "react"

export const MultiForm = (props) => {

    let forms = React.Children.toArray(props.children)
    const [num, setNum] = useState(0)

    const prev = () => {
        if (num > 0)
            setNum(num - 1)
        // if(num == 0)
        // disable
    }
    const next = () => {
        if (num < forms.length - 1)
            setNum(num + 1)
        // if(num == forms.length-1)
        // disable
    }

    return <>
        <div className='mainDiv'>
            <div className='stepDiv'>
                {forms.map((x, i) => <button onClick={() => setNum(i)} className='step'>{i + 1}</button>)}
            </div>
            <div className='formDiv'>
                {React.cloneElement(forms[num], {})}
            </div>
            <div className='btnDiv'>
                <button className='btn' onClick={prev}>חזור</button>
                <button className='btn' onClick={next}>הבא</button>
            </div>
        </div>
    </>
}