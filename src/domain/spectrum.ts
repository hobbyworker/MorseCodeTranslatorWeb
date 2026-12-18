// The strength of each frequency in a stretch of sound, and of one frequency as sound goes by — what finding a Morse tone
// and hearing it come and go are made of. Plain arithmetic on samples.

/** The power of each frequency in `size` samples of `samples` from `from`, through a Hann window: bin k is k × rate ÷ size. */
export function powerSpectrum(samples: ArrayLike<number>, from: number, size: number): Float64Array {
    const real = new Float64Array(size);
    const imaginary = new Float64Array(size);
    for (let index = 0; index < size; index += 1) {
        const window = 0.5 - 0.5 * Math.cos((2 * Math.PI * index) / (size - 1));
        real[index] = (samples[from + index] ?? 0) * window;
    }
    transform(real, imaginary);
    const power = new Float64Array(size / 2);
    for (let bin = 0; bin < size / 2; bin += 1) power[bin] = real[bin]! ** 2 + imaginary[bin]! ** 2;
    return power;
}

/** The discrete Fourier transform in place — radix 2, so the length is a power of two. */
function transform(real: Float64Array, imaginary: Float64Array): void {
    const size = real.length;
    for (let index = 1, swapped = 0; index < size; index += 1) {
        let bit = size >> 1;
        for (; swapped & bit; bit >>= 1) swapped ^= bit;
        swapped ^= bit;
        if (index < swapped) {
            [real[index], real[swapped]] = [real[swapped]!, real[index]!];
            [imaginary[index], imaginary[swapped]] = [imaginary[swapped]!, imaginary[index]!];
        }
    }
    for (let length = 2; length <= size; length <<= 1) {
        const angle = (-2 * Math.PI) / length;
        const stepReal = Math.cos(angle);
        const stepImaginary = Math.sin(angle);
        for (let start = 0; start < size; start += length) {
            let turnReal = 1;
            let turnImaginary = 0;
            for (let offset = 0; offset < length / 2; offset += 1) {
                const even = start + offset;
                const odd = even + length / 2;
                const oddReal = real[odd]! * turnReal - imaginary[odd]! * turnImaginary;
                const oddImaginary = real[odd]! * turnImaginary + imaginary[odd]! * turnReal;
                real[odd] = real[even]! - oddReal;
                imaginary[odd] = imaginary[even]! - oddImaginary;
                real[even] = real[even]! + oddReal;
                imaginary[even] = imaginary[even]! + oddImaginary;
                const nextReal = turnReal * stepReal - turnImaginary * stepImaginary;
                turnImaginary = turnReal * stepImaginary + turnImaginary * stepReal;
                turnReal = nextReal;
            }
        }
    }
}

/** The power of `frequency` in `length` samples of `samples` from `from` (Goertzel), as a share of a full-scale tone's. */
export function powerAt(
    samples: ArrayLike<number>,
    from: number,
    length: number,
    frequency: number,
    rate: number,
): number {
    const coefficient = 2 * Math.cos((2 * Math.PI * frequency) / rate);
    let previous = 0;
    let beforePrevious = 0;
    for (let index = 0; index < length; index += 1) {
        const current = (samples[from + index] ?? 0) + coefficient * previous - beforePrevious;
        beforePrevious = previous;
        previous = current;
    }
    const power = previous ** 2 + beforePrevious ** 2 - coefficient * previous * beforePrevious;
    return power / (length * length * 0.25);
}

/** `power` in decibels, silence held at −120. */
export function decibels(power: number): number {
    return 10 * Math.log10(power + 1e-12);
}
