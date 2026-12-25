export function FileOutput(blob, name)
{
    const dataurl = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = dataurl
    a.download = name
    a.click()
}