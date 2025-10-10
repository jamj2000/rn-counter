import { TouchableOpacity } from 'react-native'
import React from 'react'

const Boton = ({ style, onPress, children }) => {
    return (
        <TouchableOpacity style={style} onPress={onPress}  >
            {children}
        </TouchableOpacity>
    )
}

export default Boton