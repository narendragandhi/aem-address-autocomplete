/*
 * <license header>
 */

import React from 'react'
import ReactDOM from 'react-dom'

import Runtime, { init } from '@adobe/exc-app'

import App from './components/App'
import './index.css'

try {
  require('./exc-runtime')
  init(bootstrapInExcShell)
} catch (e) {
  console.log('application not running in Adobe Experience Cloud Shell')
  bootstrapRaw()
}

function bootstrapRaw () {
  const mockRuntime = { on: () => {} }
  const mockIms = {}

  ReactDOM.render(
    <App runtime={mockRuntime} ims={mockIms} />,
    document.getElementById('root')
  )
}

function bootstrapInExcShell () {
  const runtime = Runtime()

  runtime.on('ready', ({ imsOrg, imsToken, imsProfile, locale }) => {
    runtime.done()
    console.log('Ready! received imsProfile:', imsProfile)
    const ims = {
      profile: imsProfile,
      org: imsOrg,
      token: imsToken
    }
    ReactDOM.render(
      <App runtime={runtime} ims={ims} />,
      document.getElementById('root')
    )
  })

  runtime.solution = {
    icon: 'AdobeExperienceCloud',
    title: 'AddressAutocomplete',
    shortTitle: 'AddressAutocomplete'
  }
  runtime.title = 'AddressAutocomplete'
}
