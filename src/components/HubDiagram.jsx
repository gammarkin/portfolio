import React from 'react'

const steps = [
  { title: 'Marketplaces', text: 'webhooks' },
  { title: 'Ingress API', text: 'validate, enqueue' },
  { title: 'Queues', text: 'one per platform' },
  { title: 'Workers', text: 'retry, backoff' },
  { title: 'Adapters', text: 'one per platform' },
  { title: 'ERP', text: 'orders, invoices' },
]

export default function HubDiagram() {
  return (
    <figure className='hub__container'>
      <ol className='hub__steps'>
        {steps.map(({ title, text }) => (
          <li key={title} className='hub__step'>
            <span className='hub__title'>{title}</span>
            <span className='hub__text'>{text}</span>
          </li>
        ))}
      </ol>
      <figcaption className='hub__caption'>Idempotent Receiver · Content-Based Router · Dead Letter Channel</figcaption>
    </figure>
  )
}
