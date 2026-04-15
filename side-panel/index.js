const options = { includeCorrectionTypes: true, expectedInputLanguages: ["en"] }


document.addEventListener('DOMContentLoaded', async () => {
    const sentenceInput = document.getElementById('sentenceInput');
    const submitBtn = document.getElementById('submitBtn');
    const resultDiv = document.getElementById('result');
    const downloadBtn = document.getElementById('downloadBtn');

    submitBtn.addEventListener('click', () => {
        const sentence = sentenceInput.value;
        if (!sentence) return;
        resultDiv.textContent = 'Proofreading...';
        proofread(sentence)
    });

    downloadBtn.addEventListener('click', () => {
        triggerDownload()
    })

    const availability = await checkAvailability()
    resultDiv.textContent = availability
    handleAvailability(availability)

    async function checkAvailability() {
        if (!'Proofreader' in window) {
            return Promise.resolve('Not supported')
        }
        const availability = await Proofreader.availability(options)
        return availability
    }

    function handleAvailability(availability) {
        if (availability === 'downloadable') {
            downloadBtn.style.display = 'block'
            return
        }
        downloadBtn.style.display = 'none'
        if (availability === 'downloading') {
            triggerDownload()
        }
    }

    async function triggerDownload() {
        const proofreader = await Proofreader.create({
            ...options,
            monitor(m) {
                m.addEventListener('downloadprogress', e => {
                    resultDiv.textContent = `Downloading... ${e.loaded * 100}%`
                })
            }
        })
        proofreader.destroy()
    }

    async function proofread(sentence) {
        const proofreader = await Proofreader.create(options)
        const result = await proofreader.proofread(sentence)
        console.log(result)
        if (result?.corrections?.length === 0) {
            resultDiv.textContent = `✅ No corrections needed.`
            return
        }
        resultDiv.textContent = `
            ❌: ${sentence}
            ✅: ${result.correctedInput}

            Corrections: 
                ${result.corrections.map(c => {
                    return `
                        ${c.types.join('/')} issue: ${sentence.slice(c.startIndex, c.endIndex)} => ${c.correction}`
                }).join('\n')}
        `
        proofreader.destroy()
    }

});

const resultExample = {
    "correctedInput": "I have a dog.",
    "corrections": [
        {
            "correction": "have",
            "endIndex": 5,
            "startIndex": 2,
            "types": [
                "grammar"
            ]
        },
        {
            "correction": "dog.",
            "endIndex": 12,
            "startIndex": 8,
            "types": [
                "grammar"
            ]
        }
    ]
}