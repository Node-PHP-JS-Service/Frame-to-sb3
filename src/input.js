import { convertVideo } from './convert.js'
import { Package } from './package.js'
import { FileOutput } from './output.js'
const convert = document.getElementById("convert")

function removeLastSegment(str) {
    return str.substring(0, str.lastIndexOf("."));
}

convert.addEventListener("submit", async (e) => {
    e.preventDefault()
    let data = await convertVideo(convert.video.files[0], parseInt(convert.framelate.value))
    let zipblob = await Package(data, convert.framelate.value)
    FileOutput(zipblob, removeLastSegment(convert.video.files[0].name) + ".sb3")
    progresstext.textContent = "完成!"
    progressbar.value = 10
})