import { useState } from 'react'
import './index.css'
import config from "../../config.json";

import type { Tool } from "../../config.d.ts";


export default () => {

    const [tool, setTool] = useState<Tool>("pencil");

    const AppName = config.name

  return (
    <div>
        <h1 className='text-center py-5'>{AppName}</h1>
        <div className='col-md-12 mt-4 mb-5 d-flex align-items-center justify-content-around'>
            <div className='d-flex col-md-4 justify-content-between'>
                {
                    config.tools.map((t) => (
                        <label key={t}>
                            <input 
                                type="radio"
                                name='tool'
                                value={t}
                                checked={tool == t}
                                onChange={() => setTool(t)}
                            />
                            {t}
                        </label>
                    ))
                }
            </div>
        </div>
    </div>
  )
}
