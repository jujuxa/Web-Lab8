type RGBColor = [number, number, number]
enum ColorName { Red = 'red', Green = 'green', Blue = 'blue' }

function rgbToHex(color: RGBColor): string {
    for (const channel of color) {
        if (!Number.isInteger(channel) || channel < 0 || channel > 255) {
            throw new RangeError('Канал должен быть целым числом от 0 до 255')
        }
    }
    return '#' + color.map(n => n.toString(16).padStart(2, '0')).join('')
}

function getColor(name: ColorName): { rgb: RGBColor; hex: string } {
    const colors: Record<ColorName, RGBColor> = {
        red: [255, 0, 0],
        green: [0, 255, 0],
        blue: [0, 0, 255]
    }
    const rgb = colors[name]
    return { rgb, hex: rgbToHex(rgb) }
}

for (const name of Object.values(ColorName)) console.log(getColor(name))
try {
    console.log(rgbToHex([0, 256, 1]))
} catch (error) {
    console.log(String(error))
}
