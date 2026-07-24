# V-Hook

## Overview

**V-Hook** is a 3D-printed locomotion mechanism that turns vibration into directional motion through hook-shaped contact structures. Instead of adding motors, wheels, or complex control circuits to every moving object, V-Hook encodes motion behavior into the printed morphology itself.

The system relies on asymmetric contact and stick-slip interaction between the hooks and the supporting surface. When a vibration source excites the object, the hook geometry biases friction and deformation, producing visible motion.

![Figure 1. V-Hook overview, design workflow, and example applications.](/media/images/docs/figures/figure-01-overview.png)

## Why V-Hook

Vibration is already present in many everyday contexts: phones, speakers, 3D printers, motors, tables, and handheld tools. It is lightweight, compact, and easy to trigger, but vibration-driven locomotion is often difficult to control without specialized mechanisms or careful tuning.

V-Hook explores a different design strategy: use fabrication geometry as the control layer. The printed hooks become a reusable motion primitive that can be attached to objects, combined into modules, and shared through a design platform.

## Core Contributions

- A morphology-mediated locomotion mechanism based on 3D-printed hook structures.
- A fabrication pipeline for producing hook geometries with standard FDM printing.
- A parametric characterization of hook form, hook array configuration, hook length, vibration condition, contact surface, material, and payload.
- A design tool and online community platform for generating, documenting, and sharing V-Hook designs.
- Application prototypes showing how ambient or everyday vibration can become visible motion.

## Fabrication Pipeline

V-Hook is fabricated with a standard FDM printer. In the final prototype pipeline, the paper uses a **Prusa Mk3S+**, a **0.4 mm nozzle**, and **PolyMax PLA**. The hook geometry is formed by controlling suspended extrusion: filament is extruded while the printhead travels between support regions, and gravity shapes the filament into a curved hook.

![Figure 2. Fabrication pipeline for generating hook structures.](/media/images/docs/figures/figure-02-fabrication.png)

The paper studies four basic hook morphologies:

| Hook form | Main behavior | Downloads |
| --- | --- | --- |
| Full hook | Stable directional movement along the hook bend direction. | [G-code](/media/downloads/docs/full-hook/FormTestingPrototype_FullHook_Base48mmx48mm_Array6x6_L20mm.gcode) [3dm](/media/downloads/docs/full-hook/FormTestingPrototype_FullHook_Base48mmx48mm_Array6x6_L20mm.3dm) [Gh](/media/downloads/docs/full-hook/FormTestingPrototype_FullHook_Base48mmx48mm_Array6x6_L20mm.gh) |
| Tilted hook | Directional movement with a more compliant load path. | [G-code](/media/downloads/docs/tilted-hook/FormTestingPrototype_TiltedHook_Base48mmx48mm_Array6x6_L20mm.gcode) [3dm](/media/downloads/docs/tilted-hook/FormTestingPrototype_TiltedHook_Base48mmx48mm_Array6x6_L20mm.3dm) [Gh](/media/downloads/docs/tilted-hook/FormTestingPrototype_TiltedHook_Base48mmx48mm_Array6x6_L20mm.gh) |
| Half hook | Often moves opposite to the hook bend because of its asymmetric contact pattern. | [G-code](/media/downloads/docs/half-hook/FormTestingPrototype_HalfHook_Base48mmx48mm_Array6x6_L20mm.gcode) [3dm](/media/downloads/docs/half-hook/FormTestingPrototype_HalfHook_Base48mmx48mm_Array6x6_L20mm.3dm) [Gh](/media/downloads/docs/half-hook/FormTestingPrototype_HalfHook_Base48mmx48mm_Array6x6_L20mm.gh) |
| Double hook | More spring-like deformation and a wider validated excitation window. | [G-code](/media/downloads/docs/double-hook/FormTestingPrototype_DoubleHook_Base48mmx48mm_Array6x6_L40mm.gcode) [3dm](/media/downloads/docs/double-hook/FormTestingPrototype_DoubleHook_Base48mmx48mm_Array6x6_L40mm.3dm) [Gh](/media/downloads/docs/double-hook/FormTestingPrototype_DoubleHook_Base48mmx48mm_Array6x6_L40mm.gh) |

These hook forms can be further adjusted through hook length, density, array layout, support-wall placement, base shape, and module connection strategy.

## Motion Principle

V-Hook moves because vibration repeatedly changes how the hooks contact the surface. During each vibration cycle, hooks deform, stick, slip, and recover. Since the hooks are asymmetric, friction is not balanced across directions. This creates a net displacement over repeated cycles.

![Figure 3. Motion principle of asymmetric contact and stick-slip locomotion.](/media/images/docs/figures/figure-03-motion-principle.png)

The important design idea is that motion is not controlled only by the vibration source. It is jointly shaped by:

- **Vibration condition:** frequency, intensity, source type, and stability.
- **Contact surface:** material, roughness, rigidity, and contamination such as water or sand.
- **Load:** object mass, payload placement, and whether the hooks keep stable contact.
- **Morphology:** hook form, length, stiffness, density, and base geometry.

These are the same conditions that users should describe when uploading community examples.

## Standard Prototype

The final paper uses a standard prototype as a baseline for characterization:

| Parameter | Baseline value |
| --- | --- |
| Hook form | Full hook |
| Footprint | 48 mm x 48 mm |
| Hook array | 10 x 10 |
| Number of hooks | 100 |
| Hook length | 15 mm |
| Base thickness | 1.2 mm |
| Module mass | 3.8 g |

**Prototype files:** [G-code](/media/downloads/docs/standard-prototype/StandardPrototype_FullHook_Base48mmx48mm_Array10x10_L15mm.gcode) [3dm](/media/downloads/docs/standard-prototype/StandardPrototype_FullHook_Base48mmx48mm_Array10x10_L15mm.3dm) [Gh](/media/downloads/docs/standard-prototype/StandardPrototype_FullHook_Base48mmx48mm_Array10x10_L15mm.gh)

The vibration platform was driven by an **SDVC-31 controller**. The output voltage was fixed at **90 V**, while the controller frequency was varied. The paper notes that the controller frequency does not necessarily equal the physical vibration frequency of the platform.

![Figure 4. Experimental setup and measurement workflow.](/media/images/docs/figures/figure-04-experimental-setup.png)

## Evaluation Metrics

The paper evaluates V-Hook through three practical metrics:

| Metric | Meaning |
| --- | --- |
| Accuracy | How closely the module moves along the intended direction. |
| Validated excitation window | The range of vibration inputs where motion remains reliable, with at least 90% mean accuracy. |
| Maximum payload | The largest added mass under which the module maintains stable contact and still reaches at least 90% mean accuracy. |

Each data point was measured from multiple independently printed samples and repeated trials. Trials with insufficient displacement or loss of contact were counted as failures for excitation-window and payload thresholds.

## Basic Testing

The standard prototype showed a usable excitation range where motion accuracy stayed high. Accuracy did not simply improve with stronger or faster excitation; instead, performance depended on whether the vibration matched the morphology and contact condition.

![Figure 5. Basic testing results for the standard prototype.](/media/images/docs/figures/figure-05-basic-testing.png)

A key result is the payload performance. The 15 mm module with a mass of about **3.8 g** carried up to **270 g**, corresponding to roughly a **71:1 payload-to-weight ratio**. Compression testing also showed that the printed hook structure could tolerate substantial vertical load before fully flattening.

## Morphological Parameters

### Hook Form

All four hook forms achieved at least 90% accuracy within their own validated excitation windows. The double hook showed the widest window, likely because its compliant spring-like structure allowed periodic deformation across a broader range of vibration inputs.

![Figure 6. Hook form comparison: full, tilted, half, and double hooks.](/media/images/docs/figures/figure-06-hook-form.png)

The half hook tended to be less directionally stable because it could deform more freely. Tilted and double hooks showed lower maximum payloads under some conditions, which the paper attributes to their more compliant load paths and lower effective vertical stiffness.

### Hook Array Configuration

Increasing the number of hooks increases support area and can improve maximum payload. However, denser arrays can also narrow the validated excitation window because neighboring hooks interfere with one another through local contact and deformation.

![Figure 7. Hook array configuration and density effects.](/media/images/docs/figures/figure-07-array-configuration.png)

This means density is not simply a "more is better" parameter. It should be selected according to the object weight, available vibration strength, and required motion reliability.

### Hook Length

Hook length has a non-monotonic effect. Short hooks may not deform enough to produce strong directional bias. Longer hooks can improve accuracy and payload up to a point, but excessive length reduces stiffness and causes structural instability.

![Figure 8. Hook length effects on motion and payload.](/media/images/docs/figures/figure-08-hook-length.png)

In the tested set, **15 mm hooks** achieved the maximum payload of **270 g**. At **40 mm**, hooks became too compliant and could collapse under their own weight, preventing reliable locomotion.

## Design Space

V-Hook supports three major composition strategies: mixing morphologies on one base, changing the base to create 3D motion, and connecting multiple modules into larger motion systems.

![Figure 9. V-Hook design space.](/media/images/docs/figures/figure-09-design-space.png)

### Multiple Morphologies on One Base

Different hook forms and densities can be placed on the same substrate. This allows one object to encode multiple motion responses rather than using a single uniform hook array.

### From 2D to 3D Motion

Changing the base shape shifts mass distribution and contact geometry. The same hook principle can then support rolling, rocking, tilting, and lifting behaviors, not only planar sliding.

### Connected Module Composition

Modules can be connected with hinges, adhesives, or other connectors. By composing simpler units, designers can create sequential, coupled, or competing motion behaviors.

## Environmental Conditions

### Vibration Sources

The final paper evaluates multiple vibration sources and classifies their outputs as sustained, intermittent, unstable, or unreliable.

| Source | Result summary |
| --- | --- |
| Platform | Most controllable and repeatable for characterization. |
| Motor | Can drive visible motion, but stability depends strongly on mounting and intensity. |
| Tapping | Useful for playful and participatory interaction, but input is less continuous. |
| Speaker | Can convert sound or music into motion when frequency and amplitude are suitable. |

For documentation and community uploads, a useful vibration-condition description should include the source, approximate frequency or trigger pattern, intensity if known, and whether the excitation was continuous or intermittent.

### Contact Surfaces

The paper tests surfaces including glass, wood, acrylic, marble, sand, and water-covered surfaces.

![Figure 10. V-Hook performance on different contact surfaces.](/media/images/docs/figures/figure-10-contact-surfaces.png)

Rigid surfaces maintained more stable contact and higher accuracy. Smoother rigid surfaces generally enabled higher velocity. Sand and water-covered surfaces were more difficult because contact became unstable, although changes in hook length could partially compensate.

### Material and Durability

The paper compares PolyMax PLA and TPU. TPU provided greater flexibility and elastic recovery, but it also deformed more during vibration and made suspended bridge printing harder. Under the tested scale and conditions, PLA produced better directional accuracy and payload capacity because it better preserved the intended hook contact geometry.

![Figure 11. Material comparison and durability results.](/media/images/docs/figures/figure-11-material.png)

## Design Tool and Online Platform

### Software Tool

The design tool was built with **Rhinoceros**, **Grasshopper**, and **Human UI**. It helps users choose a base, define the contact surface, specify object weight, select hook type, and preview expected motion.

![Figure 12. Software design tool workflow.](/media/images/docs/figures/figure-12-design-tool.png)

The tool translates experimental findings into a practical design workflow. Instead of asking users to manually tune every print, it guides them through morphology and fabrication choices.

### Online Platform

The online platform supports sharing V-Hook designs as community knowledge. Each shared design should document not only geometry, but also the conditions that made the motion work.

![Figure 13. Online platform for browsing and sharing V-Hook designs.](/media/images/docs/figures/figure-13-online-platform.png)

For the current website, the most useful upload fields are:

| Field | What to describe |
| --- | --- |
| Vibration condition | Source, frequency or trigger pattern, intensity, and whether vibration is continuous. |
| Contact surface | Surface material, roughness, rigidity, and any special condition such as water, sand, or fabric. |
| Load | Object weight, carried payload, placement of the payload, and whether contact stayed stable. |

These three fields map directly to the main practical variables found in the paper.

## Applications

### Everyday Vibration

V-Hook can turn existing vibration into visible motion. The paper demonstrates examples using 3D printer vibration, speaker vibration, and phone vibration.

![Figure 14. Everyday vibration applications.](/media/images/docs/figures/figure-14-everyday-vibration.png)

These examples show how motion can be produced without adding a dedicated locomotion mechanism to each object. The vibration source can remain external or already embedded in the environment.

### Playful and Participatory Motion Systems

**V-Lego** uses LEGO-compatible parts with V-Hook structures. Children can assemble moving objects and trigger motion through tapping or a motor.

![Figure 15. V-Lego components and motion modes.](/media/images/docs/figures/figure-15-v-lego.png)

**V-Curling** explores motion as a game interaction. Changing surface friction through sweeping affects direction, speed, and collisions.

![Figure 16. V-Curling interaction prototype.](/media/images/docs/figures/figure-16-v-curling.png)

### Attach-On Motion

V-Hook structures can be attached to everyday objects so they can shift or rotate on a surface. The paper discusses examples such as monitoring cameras and shared documents.

![Figure 17. Attach-on motion examples.](/media/images/docs/figures/figure-17-attach-on-motion.png)

### Lightweight V-Robot

The paper also presents **V-Robot**, which integrates an ESP32 Bluetooth control board and a servo motor with a V-Hook structure. In agricultural examples, low vibration supports guided movement and stronger vibration can help release carried seeds or fertilizer. In household examples, the robot can carry light objects and sweep tabletop debris.

![Figure 18. Lightweight V-Robot applications.](/media/images/docs/figures/figure-18-v-robot.png)

## Design Guidance

Use these rules of thumb when designing or documenting a V-Hook prototype:

| Design decision | Practical guidance |
| --- | --- |
| Need higher payload | Increase support area or hook count, but retest the excitation window. |
| Need more reliable direction | Start with full hooks and rigid surfaces before exploring more compliant forms. |
| Need broader vibration tolerance | Consider double hooks, while checking payload limitations. |
| Need faster or smoother motion | Test smoother rigid surfaces and adjust vibration condition gradually. |
| Motion fails on sand or water | Try changing hook length, reducing payload, or moving to a more stable contact surface. |
| User cannot measure precisely | Record qualitative descriptions of vibration, contact surface, and load instead of forcing exact numbers. |

## Limitations and Future Work

V-Hook is not intended to replace precise motorized locomotion. It is better suited to lightweight objects, playful interaction, ambient motion, and scenarios where the vibration source can be simple or external.

The paper identifies several future directions:

- More detailed morphology-to-motion models.
- Richer motion metrics such as speed, trajectory stability, jump height, and recovery behavior.
- Better design support for mixed surfaces and changing environmental conditions.
- More integrated robotic systems that combine V-Hook morphology with active sensing or control.

## Conclusion

V-Hook reframes vibration-driven locomotion as a fabrication and morphology design problem. By encoding motion into printed hook structures, it makes vibration-driven movement easier to prototype, share, and integrate into interactive objects.

For this website, the key documentation goal is to help users understand not only what geometry was printed, but also under what **vibration condition**, **contact surface**, and **load** the motion was observed.

## Source

- Final manuscript source: `UIST2026___V_Hook__final.zip`
- Earlier extracted PDF reference: `uist26a-sub6123-i7.pdf`
