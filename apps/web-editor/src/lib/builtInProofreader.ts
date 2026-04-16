import { useCallback, useState } from 'react';

interface Options {
    includeCorrectionTypes: boolean;
    expectedInputLanguages: string[];
}

const proofreaderOptions = {
    includeCorrectionTypes: true,
    expectedInputLanguages: ["en"]
}

let proofreader = null

export const triggerDownload = async (onProgress: (progress: string) => void) => {
    const proofreader = await Proofreader.create({
        ...proofreaderOptions,
        monitor(m) {
            m.addEventListener('downloadprogress', e => {
                onProgress(`${e.loaded * 100}%`)
            })
        }
    })
    proofreader.destroy()
}

export const checkAvailability = async (onProgress: (progress: string) => void) => {
        if (!'Proofreader' in window) {
            return 'Not supported'
        }
        const availability = await Proofreader.availability(proofreaderOptions)
        if (['downloading', 'downloadable'].includes(availability)) {
            await triggerDownload(onProgress)
        }
        return availability
    }

export const proofread = async (sentence: string) => {
    if (!proofreader) {
        proofreader = await Proofreader.create(proofreaderOptions)
    }
    console.log('aaa', sentence)
    const result = await proofreader.proofread(sentence)
    console.log('vvv', result)
    return result
}