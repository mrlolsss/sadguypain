import React from 'react';
// import { Check, ImagePlus, LoaderCircle, X } from 'lucide-react';
import { IconCheck, IconBrandTabnine, IconPhotoUp, IconArrowBadgeLeft } from '@tabler/icons-react';
import Partlistpage from './Partlistpage';

import { api } from '../lib/api';
export default function Editorpages({
    post,
    onRequest,
    onClose,
    onSaved,
}) {
  const [buildname, setBuildname] = React.useState(post?.build_name || "")
  const [cpu, setCpu] = React.useState(post?.cpu || "");
  const [cpucooler, setCpucooler] = React.useState(post?.cpu_cooler || "");
  const [gpu, setGpu] = React.useState(post?.graphic_card || "")
  const [mobo, setMobo] = React.useState(post?.motherboard || "");
  const [ram, setRam] = React.useState(post?.ram || "");
  const [psu, setPsu] = React.useState(post?.power_supply || "");
  const [casing, setCasing] = React.useState(post?.pc_case || "");
  const [storage, setStorage] = React.useState(post?.storage_drive || "");
  const [pickingcpu, setPickingcpu] = React.useState(false);
  const [pickingcpucooler, setPickingcpucooler] = React.useState(false);
  const [pickinggpu, setPickinggpu] = React.useState(false);
  const [pickingmobo, setPickingmobo] = React.useState(false);
  const [pickingram, setPickingram] = React.useState(false);
  const [pickingpsu, setPickingpsu] = React.useState(false);
  const [pickingcasing, setPickingcasing] = React.useState(false);
  const [pickingstorage, setPickingstorage] = React.useState(false);
  const watts = {
    "": 0,
    // processor
    "Intel® Core™ i3-10105F Processor": 65,
    "AMD Ryzen™ 5 5500F": 65,
    "AMD Ryzen™ 5 7600": 65,
    "Intel® Core™ i5-12400F Processor": 65,
    "AMD Ryzen™ 7 5800X3D": 105,
    // graphic card
    "SAPPHIRE NITRO+ AMD RX 590 8G G5 SE": 225,
    "Sapphire PULSE RX 9050 8G": 100,
    "SAPPHIRE PULSE AMD Radeon™ RX 6600 8GB": 132,
    "ASUS Dual GeForce RTX™ 4060 OC Edition 8GB": 115,
    "ASUS PRIME GeForce RTX™ 5070 OC Edition 12GB": 250,
    // motherboard
    "Soyo SY-Kuanglong B460M": 45,
    "ASUS Prime A520M-K": 45,
    "MSI PRO B650M-P": 45,
    "ASUS PRIME H610M-E D4": 45,
    "MSI B550M PRO-VDH WIFI": 45,
    // cpu cooler
    "ARCTIC Liquid Freezer III 240": 15,
    "Thermalright Peerless Assassin 120 SE": 10,
    // hard drive type
    "Standard Hard Drive": 20,
    "Solid State Drive": 5,
    "NVME Drive": 12,
    "Solid State Drive + Standard Hard Drive": 25, 
    "NVME Drive + Standard Hard Drive": 32,
    "NVME Drive + Solid State Drive": 17,
    "NVME Drive + Solid State Drive + Standard Hard Drive": 37,
    // ram
    "1x 8gb GeIL DDR4 2666MHz": 3,
    "2x 8gb (16gb) GeIL DDR4 2666MHz": 6,
    "1x 8gb Kingston FURY Beast DDR4 3200MHz": 3,
    "2x 8gb (16gb) Kingston FURY Beast DDR4 3200MHz": 6,
    "2x 8gb (16gb) Corsair Vengeance LPX DDR4 3600MHz": 6,
    "2x 16gb (32gb) Corsair Vengeance LPX DDR4 3600MHz": 8,
    "1x 8gb Kingston FURY Beast DDR5 5600MHz": 3,
    "2x 8gb (16gb) Kingston FURY Beast DDR5 5600MHz": 6,
    "1x 16gb Corsair Vengeance DDR5 6000MHz": 4,
    "2x 16gb (32gb) Corsair Vengeance DDR5 6000MHz": 8,
    // power supply
    "FSP HV PRO 550W": 550,
    "Segotep BN350 350W": 350,
    "Corsair CX650 650W 80 PLUS Bronze": 650,
    "Corsair RM750e 750W 80 PLUS Gold": 750,
  }
  const totalwattage = (watts[cpu] || 0) + (watts[cpucooler] || 0) + (watts[gpu] || 0) + (watts[mobo] || 0) + (watts[ram] || 0) + (watts[storage] || 0);
  const sockets = {
    // intel socket
    "Intel® Core™ i3-10105F Processor": "1200",
    "Soyo SY-Kuanglong B460M": "1200",
    "Intel® Core™ i5-12400F Processor": "1700",
    "ASUS PRIME H610M-E D4": "1700",
    // amd socket
    "AMD Ryzen™ 5 5500F": "AM4",
    "AMD Ryzen™ 5 7600": "AM5",
    "AMD Ryzen™ 7 5800X3D": "AM4",
    "ASUS Prime A520M-K": "AM4",
    "MSI PRO B650M-P": "AM5",
    "MSI B550M PRO-VDH WIFI": "AM4",
  }
  const ramtype = {
    // mobo type
    "Soyo SY-Kuanglong B460M": "DDR4",
    "ASUS Prime A520M-K": "DDR4",
    "MSI PRO B650M-P": "DDR5",
    "ASUS PRIME H610M-E D4": "DDR4",
    "MSI B550M PRO-VDH WIFI": "DDR4",
    // ram
    "1x 8gb GeIL DDR4 2666MHz": "DDR4",
    "2x 8gb (16gb) GeIL DDR4 2666MHz": "DDR4",
    "1x 8gb Kingston FURY Beast DDR4 3200MHz": "DDR4",
    "2x 8gb (16gb) Kingston FURY Beast DDR4 3200MHz": "DDR4",
    "2x 8gb (16gb) Corsair Vengeance LPX DDR4 3600MHz": "DDR4",
    "2x 16gb (32gb) Corsair Vengeance LPX DDR4 3600MHz": "DDR4",
    "1x 8gb Kingston FURY Beast DDR5 5600MHz": "DDR5",
    "2x 8gb (16gb) Kingston FURY Beast DDR5 5600MHz": "DDR5",
    "1x 16gb Corsair Vengeance DDR5 6000MHz": "DDR5",
    "2x 16gb (32gb) Corsair Vengeance DDR5 6000MHz": "DDR5",
  }
  const itemdetail = {
    // processor
    "AMD Ryzen™ 7 5800X3D": "https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-7-5800x3d.html",
    "AMD Ryzen™ 5 5500F": "https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5500f.html",
    "AMD Ryzen™ 5 7600": "https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-5-7600.html",
    "Intel® Core™ i3-10105F Processor": "https://www.intel.com/content/www/us/en/products/sku/203474/intel-core-i310105f-processor-6m-cache-up-to-4-40-ghz/specifications.html",
    "Intel® Core™ i5-12400F Processor": "https://www.intel.com/content/www/us/en/products/sku/134587/intel-core-i512400f-processor-18m-cache-up-to-4-40-ghz/specifications.html",
    // gpu
    "ASUS PRIME GeForce RTX™ 5070 OC Edition 12GB": "https://www.techpowerup.com/gpu-specs/geforce-rtx-5070.c4218",
    "SAPPHIRE NITRO+ AMD RX 590 8G G5 SE": "https://www.techpowerup.com/gpu-specs/radeon-rx-590.c3322",
    "Sapphire PULSE RX 9050 8G": "https://www.techpowerup.com/gpu-specs/radeon-rx-9050.c4424",
    "SAPPHIRE PULSE AMD Radeon™ RX 6600 8GB": "https://www.techpowerup.com/gpu-specs/radeon-rx-6600.c3696",
    "ASUS Dual GeForce RTX™ 4060 OC Edition 8GB": "https://www.techpowerup.com/gpu-specs/geforce-rtx-4060.c4107",
    // mobo
    "Soyo SY-Kuanglong B460M": "https://www.soyocn.net/2020/0508/2779.html",
    "ASUS Prime A520M-K": "https://www.asus.com/my/motherboards-components/motherboards/prime/prime-a520m-k/",
    "MSI PRO B650M-P": "https://www.msi.com/Motherboard/PRO-B650M-P",
    "ASUS PRIME H610M-E D4": "https://www.asus.com/my/motherboards-components/motherboards/prime/prime-h610m-e-d4/",
    "MSI B550M PRO-VDH WIFI": "https://www.msi.com/Motherboard/B550M-PRO-VDH-WIFI",
  }
  const [image, setImage] = React.useState(null);
  const [removeImage, setRemoveimage] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const preview = React.useMemo(() => image ? URL.createObjectURL(image) : null, [image]);
  React.useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);
    if (pickingcpu) {
    return (
      <Partlistpage category="cpu" onSelect={(cpuname) => {setCpu(cpuname); setPickingcpu(false);}}
      onBack={() => setPickingcpu(false)} /> 
    );
  }
  if (pickingcpucooler) {
    return (
      <Partlistpage category="cpucooler" onSelect={(cooler) => {setCpucooler(cooler); setPickingcpucooler(false);}}
      onBack={() => setPickingcpucooler(false)} /> 
    );
  }
  if (pickinggpu) {
    return (
      <Partlistpage category="gpu" onSelect={(gpu) => {setGpu(gpu); setPickinggpu(false);}}
      onBack={() => setPickinggpu(false)} /> 
    );
  }
  if (pickingmobo) {
    return (
      <Partlistpage category="motherboard" onSelect={(motherboard) => {setMobo(motherboard); setPickingmobo(false);}}
      onBack={() => setPickingmobo(false)} /> 
    );
  }
  if (pickingram) {
    return (
      <Partlistpage category="ram" onSelect={(pickram) => {setRam(pickram); setPickingram(false);}}
      onBack={() => setPickingram(false)} /> 
    );
  }
  if (pickingpsu) {
    return (
      <Partlistpage category="psu" onSelect={(powersupply) => {setPsu(powersupply); setPickingpsu(false);}}
      onBack={() => setPickingpsu(false)} /> 
    );
  }
  if (pickingcasing) {
    return (
      <Partlistpage category="pccase" onSelect={(pccasing) => {setCasing(pccasing); setPickingcasing(false);}}
      onBack={() => setPickingcasing(false)} /> 
    );
  }
  if (pickingstorage) {
    return (
      <Partlistpage category="storage" onSelect={(drive) => {setStorage(drive); setPickingstorage(false);}}
      onBack={() => setPickingstorage(false)} /> 
    );
  }
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
        const form = new FormData();
        form.append("build_name", buildname.trim());
        form.append("cpu", cpu.trim());
        form.append("cpu_cooler", cpucooler.trim());
        form.append("graphic_card", gpu.trim());
        form.append("motherboard", mobo.trim());
        form.append("ram", ram.trim());
        form.append("power_supply", psu.trim());
        form.append("storage_drive", storage.trim());
        form.append("pc_case", casing.trim());
        if (image) form.append('image', image);
        if (removeImage) form.append('remove_existing_image', 'true');
        await api(post ? `/Build-PC/${post.id}` : "/Build-PC", {
            method: post ? 'PUT' : 'POST',
            body: form
          });
          await onSaved();
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
    }
    return <main className="wrap main-content">
       <button type="button" className="button button-outline" onClick={onClose}><IconArrowBadgeLeft size={12} />back</button>          
          <div className="modal-head">
            <div>
              <div className="eyebrow muted">Component List:</div>
              <h3>
                {post ? 'Edit your build' : 'Pick a component'}
              </h3>
            </div>
            </div>
            <form onSubmit={submit}>
              <div className="part-row">
              <label>Build name<input type="text" placeholder="name.." value={buildname} onChange={(e) => setBuildname(e.target.value)} required/></label>
              </div>
              <div className="part-row">
              <label>CPU:</label>
              {cpu ? (
                <div className="pick-item">
                  <span>{cpu}</span>
                  {itemdetail[cpu] && <a className="detail-link" href={itemdetail[cpu]} target="_blank" rel="noreferrer">detail<IconArrowBadgeLeft size={12} /></a>}
                  <button type="button" onClick={() => setCpu("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingcpu(true)}>+ Choose CPU</button>
              )}
              </div>
              <div className="part-row">
              <label>CPU cooler:</label>
                {cpucooler ? (
                <div className="pick-item">
                  <span>{cpucooler}</span>
                  <button type="button" onClick={() => setCpucooler("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingcpucooler(true)}>+ Choose CPU cooler</button>
              )}
              </div>
              <div className="part-row">
              <label>Graphic card:</label>
               {gpu ? (
                <div className="pick-item">
                  <span>{gpu}</span>
                  {itemdetail[gpu] && <a className="detail-link" href={itemdetail[gpu]} target="_blank" rel="noreferrer">detail<IconArrowBadgeLeft size={12} /></a>}
                  <button type="button" onClick={() => setGpu("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickinggpu(true)}>+ Choose graphic card</button>
              )}
              </div>
              <div className="part-row"> 
              <label>Motherboard:</label>
               {mobo ? (
                <div className="pick-item">
                  <span>{mobo}</span>
                  {itemdetail[mobo] && <a className="detail-link" href={itemdetail[mobo]} target="_blank" rel="noreferrer">detail<IconArrowBadgeLeft size={12} /></a>}
                  <button type="button" onClick={() => setMobo("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingmobo(true)}>+ Choose motherboard</button>
              )}
              </div>
              <div className="part-row">
              <label>RAM:</label>
               {ram ? (
                <div className="pick-item">
                  <span>{ram}</span>
                  <button type="button" onClick={() => setRam("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingram(true)}>+ Choose RAM</button>
              )}
              </div>
              <div className="part-row">
              <label>Storage drive:</label>
               {storage ? (
                <div className="pick-item">
                  <span>{storage}</span>
                  <button type="button" onClick={() => setStorage("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingstorage(true)}>+ Choose storage drive</button>
              )}
              </div>
              <div className="part-row">
              <label>Casing:</label>
               {casing ? (
                <div className="pick-item">
                  <span>{casing}</span>
                  <button type="button" onClick={() => setCasing("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingcasing(true)}>+ Choose casing</button>
              )}
              </div>
              <p className="warning">{sockets[cpu] && sockets[mobo] && (sockets[cpu] !== sockets[mobo] ? "Warning: !!!incompatible CPU and motherboard (wrong socket)" : "")}</p>
              <p className="warning">{ramtype[mobo] && ramtype[ram] && (ramtype[mobo] !== ramtype[ram] ? "Warning: !!!incompatible RAM and motherboard — match DDR4 or DDR5" : "")}</p>
              <h3 className="part-row wattage">Total Wattage: {totalwattage}W</h3>
              <p className="totalwatt part-row">{watts[psu] === 0 ? "select power supply.." : totalwattage <= watts[psu] ? "Power Supply: good to go" : "Power Supply: too weak! select Power Supply with more wattage"}</p>
              <div className="part-row">
              <label>Power supply:</label>
               {psu ? (
                <div className="pick-item">
                  <span>{psu}</span>
                  <button type="button" onClick={() => setPsu("")}>Remove</button>
                </div>
              ) : (
                <button type="button" onClick={() => setPickingpsu(true)}>+ Choose power supply</button>
              )}
              </div>
              <label className="image-label">Upload image <span>Optional PNG, JPG or WebP max 5 MB</span></label>
              <label className="upload-box">
                {preview || post?.image_url && !removeImage ? <img src={preview || post.image_url} alt="Cover preview" /> : <>
                <IconPhotoUp size={25} />
                <span>Click to upload an image</span>
                </>}
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={event => {
                setImage(event.target.files?.[0] || null);
                setRemoveimage(false);
              }} />
              </label>
              {post?.image_url && !image && !removeImage && <button className="remove-image" type="button" onClick={() => setRemoveimage(true)}>Remove current image</button>}
              {error && <div className="notice error">
                {error}
                </div>}
      <div className="modal-actions">
                <button className="button button-outline" type="button" onClick={onClose}>Cancel</button>
                <button className="button button-dark" disabled={busy}>
                  {busy ? <IconBrandTabnine className="spin" size={17} /> : <IconCheck size={17} />}
                  {" "}
                  {busy ? 'Saving...' : post ? 'Save changes' : 'Create build'}
                </button>
              </div>
            </form>
            <button type="button" className="text-action" onClick={onRequest}><p className="request">item not listed? click here to suggest maybe..</p></button>
     </main>       

    

}