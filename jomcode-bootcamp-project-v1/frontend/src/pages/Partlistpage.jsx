import React from 'react';
import { cpulist, coolerlist, gpulist, mobolist, ramlist, storagelist, caselist, psulist } from '../lib/pcpart';


export default function Partlistpage({
    category, 
    onSelect, 
    onBack,
 }) {
    return (
        <main className="wrap main-content">
            <button type="button" onClick={onBack}>Back</button>
            {category === 'cpu' && (
            <>
            <h3>Choose a CPU</h3>
            {cpulist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'cpucooler' && (
            <>
            <h3>Choose CPU cooler</h3>
            {coolerlist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )} 
            {category === 'gpu' && (
            <>
            <h3>Choose graphic card</h3>
            {gpulist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'motherboard' && (
            <>
            <h3>Choose motherboard</h3>
            {mobolist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'ram' && (
            <>
            <h3>Choose RAM</h3>
            {ramlist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'storage' && (
            <>
            <h3>Choose storage</h3>
            {storagelist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail} {item.watts} W
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'pccase' && (
            <>    
            <h3>Choose PC case</h3>
            {caselist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail}
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
            {category === 'psu' && (
            <>
            <h3>Choose power supply</h3>
            {psulist.map((item) => (
                <div key={item.name}>
                    <h4>{item.name}</h4>
                    {item.detail}
                    <button type="button" onClick={() => onSelect(item.name)}>
                        Add
                    </button>
                    <hr />
                </div>
            ))}
            </>
        )}
        </main>
    );
}