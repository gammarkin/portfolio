import React from 'react'

const steps = [
  { title: 'Stores and marketplaces', text: 'webhooks and polling' },
  { title: 'Ingress API', text: 'authenticates, validates, enqueues, answers 202' },
  { title: 'One queue per platform', text: 'an unstable API only holds its own queue' },
  { title: 'Workers', text: 'retries, backoff, canonical order' },
  { title: 'Adapters', text: 'one per platform, picked by a factory' },
  { title: 'ERP', text: 'orders, invoices, stock, prices' },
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
      <figcaption className='hub__caption'>
        Message Translator, Content-Based Router, Idempotent Receiver and Dead Letter Channel. Lost events go to an inbox and are replayed every 30 seconds.
      </figcaption>
    </figure>
  )
}
