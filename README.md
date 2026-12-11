# Between Two Planes

An interactive physics demonstration inspired by Galib Krdzalic's 2000 diploma thesis and a subsequent paper with Marco Brunelli and Hans-Rainer Trebin.

## Run locally

Open `index.html` in a browser. No packages, server or network access are required. Watch **Play sequence**, or scrub through its three stages. The separate diffusion example still has its own Play button and half-width slider. The links to the original research are external.

## Quasicrystal theory

**Order without repetition.** In an ordinary periodic crystal, a translation can map the structure onto itself. A quasicrystal can have long-range order and sharp diffraction peaks without a repeating unit cell. Some quasicrystals show rotational symmetries forbidden for periodic crystals, such as fivefold symmetry. The rhombi above illustrate this geometric idea; they are not an atomic structure.

**Dislocations and phasons.** A dislocation is a line defect; in a two-dimensional view we see its intersection as a point. In a quasicrystal, motion of a dislocation can leave behind a region with a mismatch in quasiperiodic order, called a phason wall. A phason flip is a local rearrangement between configurations of the quasiperiodic pattern, rather than a uniform shift of the whole structure.

**What shear changes.** In the two-dimensional binary model studied by Krdzalic, Brunelli and Trebin, dislocation dipoles formed under imposed shear. The phason walls widened by diffusion transverse to the glide direction. In the reported model the widening levelled off at two planes parallel to the glide plane, creating a damaged layer along which viscous glide developed. This is a result for that model, not a general claim that quasicrystals melt under shear.

[Shechtman et al. (1984)](https://doi.org/10.1103/PhysRevLett.53.1951) · [Mikulla et al. (1998)](https://arxiv.org/abs/cond-mat/9708102) · [Krdzalic, Brunelli and Trebin](https://doi.org/10.1557/PROC-643-K7.1)


## Shear sequence

The top scene is a schematic rendering, not molecular dynamics or original research data. The white dot marks a pre-existing dislocation, the blue trail shows the wake, and opposite arrows mark applied shear. The three stages show the moving defect, the phason wall it leaves behind, and the widening of that wall under continued shear. The Penrose rhombi are generated from five grid families and deformed by an illustrative display rule, not used as an atomistic lattice. Frame timing, motion and width are not measured quantities; no melting is demonstrated.

Visual reference: [Mikulla, Gumbsch and Trebin, figures 1, 3 and 4](https://arxiv.org/pdf/cond-mat/9708102#page=4). The paper by Krdzalic, Brunelli and Trebin describes the widening under shear.

## Three temperatures at the same shear rate

One shared control plays three isothermal, normalized comparisons. The wake envelope grows with sqrt(2 D × time since passage), capped at the same imposed plane spacing. The three diffusion rates are illustrative rather than calibrated to actual temperatures. The accompanying stress curve is independent: a Maxwell element at normalized shear modulus and strain rate of one gives stress = eta × (1 − exp(−strain / eta)). Lower viscosity in the warmer cases is an assumption, not an outcome of the diffusion model or a result extracted from the paper. These curves are not measurements, MD, or evidence of melting. Run both test files with `node --test model.test.cjs temperature.test.cjs`.


## Model and limits

A seeded ensemble of unbiased one-dimensional lattice walks starts at the centre. Each walker takes a unit step left or right per time step. In the bounded run an attempted step beyond either wall is rejected. The unbounded reference uses the same step directions. The curves show the root mean square distance from the origin. Lengths and times are model units. Bar heights use an autoscaled count axis; compare RMS curves to judge spread.

The bounded ensemble approaches an approximately uniform distribution with a finite RMS spread. This is a reduced model of diffusion with imposed reflecting boundaries. It does not generate a quasicrystal, simulate shear, cracks or melting, reproduce the paper, or infer the physical width of a shear layer. There are no historical graphics or simulation data in this repository.

## References

- Galib Krdzalic. *Numerische Simulation der Versetzungsbewegung in zweidimensionalen Quasikristallen*. Diplomarbeit, Universität Stuttgart, July 2000. [University bibliography, entry 66](https://www.fmq.uni-stuttgart.de/pdf_employees/hrtda.pdf#page=5).
- Galib Krdzalic, Marco Brunelli and Hans-Rainer Trebin. *Temperature Dependence of Dislocation Motion and Crack Propagation in a Two-Dimensional Binary Model Quasicrystal*. MRS Online Proceedings Library 643, K7.1. [DOI](https://doi.org/10.1557/PROC-643-K7.1). The public abstract reports a structurally damaged layer widening by transverse diffusion under shear until it reaches two planes.

## Tests

`node --test model.test.cjs`. For a research reproduction, first review the full text, original methods and any available trajectories.

