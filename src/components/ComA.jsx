import React from 'react'
import { useRecoilValue,useRecoilState } from 'recoil'
import couterAtom from '../states/counterAtom';

export default function ComA() {
    var value = useRecoilValue(couterAtom);
    var [value,setValue] = useRecoilState(couterAtom);
    function change(){
        setValue(value-2);
    }
  return (
    <div>
    <h1>{value}</h1>
    <button onClick={change}>Giam 2</button>
    </div>
  )
}
