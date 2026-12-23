// width = full working width when unfolded. sections: lateral intervals [a,b] in metres, x right-positive.
// `hinge` = lateral x of the fold hinge; wings start folded (over the top of the frame) and rotate ~`foldAngle` outward.
// hitchToWork = distance behind the hitch point to the working line (paint line).
export const IMPLEMENTS = [
  { id: 'talon16', name: 'Talon 16', kind: 'cultivator', tag: 'Folding cultivator', blurb: '16 m folding tine cultivator. Two wings flip out over the top.',
    color: '#c81e5a', dark: '#6d0f31', hitch: 'mounted', width: 16, transportWidth: 7.2, hitchToWork: 1.15, draft: 0.62,
    sections: [ { id: 'C', a: -3.6, b: 3.6 }, { id: 'R', a: 3.6, b: 8, hinge: 3.6, foldAngle: 2.79, delay: 0, dur: 1.35 }, { id: 'L', a: -8, b: -3.6, hinge: -3.6, foldAngle: 2.79, delay: 0.95, dur: 1.35 } ],
    lowerTime: 0.75, furrow: { spacing: 0.6, depth: 0.14, sharp: 0.55, clod: 0.25, tint: '#34261f' }, minPower: 160 },
  { id: 'ripsaw10', name: 'Ripsaw 10', kind: 'disc', tag: 'Trailed disc', blurb: 'Trailed disc harrow. It follows you, so plan your corners.',
    color: '#1f8f6a', dark: '#0f4735', hitch: 'trailed', width: 10, transportWidth: 4.4, hitchToWork: 4.2, draft: 0.5,
    sections: [ { id: 'C', a: -2.2, b: 2.2 }, { id: 'R', a: 2.2, b: 5, hinge: 2.2, foldAngle: 1.72, delay: 0, dur: 1.5 }, { id: 'L', a: -5, b: -2.2, hinge: -2.2, foldAngle: 1.72, delay: 0.25, dur: 1.5 } ],
    lowerTime: 0.9, furrow: { spacing: 0.32, depth: 0.08, sharp: 0.3, clod: 0.55, tint: '#40302a' }, minPower: 100 },
  { id: 'heritage5', name: 'Heritage 5', kind: 'plow', tag: 'Reversible plough', blurb: 'Five big mouldboards. Rolls over at every headland, lays deep glossy furrows.',
    color: '#2458c9', dark: '#132e69', hitch: 'mounted', width: 4, transportWidth: 2.2, hitchToWork: 1.8, draft: 0.75,
    sections: [ { id: 'C', a: -2, b: 2 } ], reversible: true, flipTime: 1.6,
    lowerTime: 0.8, furrow: { spacing: 0.8, depth: 0.26, sharp: 0.85, clod: 0.35, tint: '#2b1f1a' }, minPower: 80 },
  { id: 'featherbed6', name: 'Featherbed 6', kind: 'tiller', tag: 'Power harrow', blurb: '6 m power harrow and roller. Tight, velvety finish for detail work.',
    color: '#e07b1c', dark: '#7a3f08', hitch: 'mounted', width: 6, transportWidth: 3, hitchToWork: 0.95, draft: 0.4,
    sections: [ { id: 'C', a: -1.5, b: 1.5 }, { id: 'R', a: 1.5, b: 3, hinge: 1.5, foldAngle: 1.57, delay: 0, dur: 1.0 }, { id: 'L', a: -3, b: -1.5, hinge: -1.5, foldAngle: 1.57, delay: 0.0, dur: 1.0 } ],
    lowerTime: 0.6, furrow: { spacing: 0.2, depth: 0.035, sharp: 0.2, clod: 0.15, tint: '#4a382f' }, minPower: 70 },
  { id: 'leviathan24', name: 'Leviathan 24', kind: 'cultivator', tag: 'Monster', blurb: '24 m of steel in five sections. Wants the big tractors.',
    color: '#d43a1e', dark: '#6b1a0c', hitch: 'mounted', width: 24, transportWidth: 7.2, hitchToWork: 1.1, draft: 0.95,
    sections: [ { id: 'C', a: -3.6, b: 3.6 }, { id: 'R', a: 3.6, b: 8, hinge: 3.6, foldAngle: 2.79, delay: 0, dur: 1.4 }, { id: 'R2', a: 8, b: 12, hinge: 8, foldAngle: 2.9, parent: 'R', delay: 1.0, dur: 1.2 },
      { id: 'L', a: -8, b: -3.6, hinge: -3.6, foldAngle: 2.79, delay: 0.5, dur: 1.4 }, { id: 'L2', a: -12, b: -8, hinge: -8, foldAngle: 2.9, parent: 'L', delay: 1.5, dur: 1.2 } ],
    lowerTime: 0.95, furrow: { spacing: 0.65, depth: 0.16, sharp: 0.6, clod: 0.3, tint: '#33251e' }, minPower: 300 },
];
