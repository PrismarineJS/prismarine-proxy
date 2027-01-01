/* eslint-env mocha */

const assert = require('assert')
const EventEmitter = require('events')
const { InstantConnectProxy } = require('../')

describe('InstantConnectProxy', () => {
  it('disconnects the client without opening an upstream connection when loginHandler returns null or false', () => {
    for (const verdict of [null, false]) {
      const proxy = Object.create(InstantConnectProxy.prototype)
      proxy.options = {
        loginHandler: () => verdict,
        clientOptions: { host: '127.0.0.1', port: 25565, version: '1.8.9' }
      }
      proxy.toServerClients = new Map()

      const writes = []
      const ended = []
      const fakeClient = Object.assign(new EventEmitter(), {
        id: 7,
        version: '1.8.9',
        write: (name, data) => writes.push({ name, data }),
        end: (reason) => ended.push(reason)
      })

      proxy.onLogin(fakeClient)

      assert.strictEqual(ended.length, 1)
      assert.strictEqual(writes.length, 0)
      assert.strictEqual(proxy.toServerClients.size, 0)
    }
  })
})
