import test from 'node:test'
import assert from 'node:assert/strict'
import { initialApartments } from '../src/data.js'

test('sample stays all use the Gwarinpa, Abuja location', () => {
  assert.ok(initialApartments.length > 0)
  for (const apartment of initialApartments) {
    assert.equal(apartment.area, 'Gwarinpa')
    assert.equal(apartment.location, 'Gwarinpa, Abuja')
    assert.equal(apartment.address, 'Gwarinpa, Abuja')
    assert.ok(apartment.lat >= 9.09 && apartment.lat <= 9.12)
    assert.ok(apartment.lng >= 7.39 && apartment.lng <= 7.42)
  }
})
