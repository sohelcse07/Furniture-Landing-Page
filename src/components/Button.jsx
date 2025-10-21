import React from 'react'
import ButtonIcon from '../assets/aro.png'

function Button({text}) {
    return (
        <button className='text-sm text-primary flex items-center gap-1'>
            {text}
            <img src={ButtonIcon} alt="" />
        </button>
    )
}

export default Button
