import React from 'react'
import '@testing-library/jest-dom/vitest'
import { render, cleanup, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import SimpleBlog from './SimpleBlog'


// ($env:CI = "true") -and (npm test)

afterEach(cleanup)

test('component renders title', () => {
  const blog = {
    title: 'testing title'
  }

  const component = render (
    <SimpleBlog blog={blog} />
  )

  expect(component.container).toHaveTextContent('testing title')
})

test('component renders author', () => {
  const blog = {
    author: 'testing author'
  }

  const component = render (
    <SimpleBlog blog={blog}/>
  )

  expect(component.container).toHaveTextContent('testing author')
})

test('component renders likes', () => {
  const blog = {
    likes: 10
  }

  const component = render (
    <SimpleBlog blog={blog}/>
  )

  expect(component.container).toHaveTextContent('10')
})

describe('button:', () => {
  test('clicking like button twice calls event handler twice', () => {
    const blog = {}

    const mockHandler = vi.fn()

    const { getByText } = render (
      <SimpleBlog blog={blog} onClick={mockHandler} />
    )

    const button = getByText('like')
    fireEvent.click(button)
    fireEvent.click(button)

    expect(mockHandler.mock.calls.length).toBe(2)
  })
})