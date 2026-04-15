export type Bumblor = string
export function bumblor2arabic(bumblor: Bumblor): number  {
    // replace the following with your actual conversions
    if (bumblor === 'O') {
        return 0
    } else {
        return 1
    }
}

export function arabic2bumblor(arabic: number): string {
    // replace the following with your actual conversions
    if (arabic === 0) {
        return 'O'
    } else {
        return '1'
    }
}
