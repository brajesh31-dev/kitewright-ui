import test from 'node:test';
import assert from 'node:assert/strict';
import {routeId,KitewrightRouteTabs} from './index.js';
test('route selection accepts only the three illustrated routes',()=>{
 assert.equal(routeId('canal'),'canal');
 assert.equal(routeId('orchard'),'orchard');
 assert.equal(routeId(null),'ridge');
 assert.equal(routeId('toString'),'ridge');
 assert.equal(KitewrightRouteTabs.observedAttributes[0],'value');
});
