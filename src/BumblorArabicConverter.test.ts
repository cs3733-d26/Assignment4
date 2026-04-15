import {describe, test, expect} from 'vitest'
import {bumblor2arabic, arabic2bumblor} from "./BumblorArabicConverter.ts";

describe('Tests of converting Arabic to Bumblor', () => {
    test('0 to O', () => {
        expect(bumblor2arabic('O')).toBe(0)
    })
    test('1 to I', () => {

    })

})

describe('Test of Out of Bounds', () => {
    test('6000', () => {
        expect(arabic2bumblor(7000)).toThrow('Out of Bounds')
    })
})

