import { afterEach, describe, expect, test } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from '../../src/components/Counter'

describe('Component/Counter', () => {
    afterEach(() => {
        cleanup()
    })

    test('初始顯示計數為 0', () => {
        render(<Counter />)
        const counterText = screen.getByTestId('CounterText')
        expect(counterText).toHaveTextContent('Counter: 0')
    })

    test('點擊按鈕後計數應增加', async () => {
        const user = userEvent.setup()
        render(<Counter />)

        const button = screen.getByTestId('CounterButton')
        await user.click(button)

        const counterText = screen.getByTestId('CounterText')
        expect(counterText).toHaveTextContent('Counter: 1')
    })

    test('連續點擊多次應累加計數', async () => {
        const user = userEvent.setup()
        render(<Counter />)

        const button = screen.getByTestId('CounterButton')
        await user.click(button)
        await user.click(button)
        await user.click(button)

        const counterText = screen.getByTestId('CounterText')
        expect(counterText).toHaveTextContent('Counter: 3')
    })
})
