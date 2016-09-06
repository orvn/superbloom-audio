# Superformula

The superformula is a generalization of the superellipse, proposed by Johan Gielis in 2003. It can describe a vast range of natural and abstract shapes using a single equation in polar coordinates:

$$r(\theta) = \left( \left|\frac{\cos\left(\frac{m\theta}{4}\right)}{a}\right|^{n_2} + \left|\frac{\sin\left(\frac{m\theta}{4}\right)}{b}\right|^{n_3} \right)^{-1/n_1}$$

By adjusting six parameters (`m`, `n1`, `n2`, `n3`, `a`, `b`), the formula produces circles, ellipses, starfish, flowers, polygons, and organic forms that closely resemble shapes found in biology. Gielis demonstrated that many natural geometries, from the cross-sections of plant stems to the outlines of leaves, starfish, and shells, can be approximated by tuning these parameters.

## Superellipse

The formula builds on Gabriel Lamé's superellipse (1818), which generalized the standard ellipse by allowing an arbitrary exponent `n`:

$$\left|\frac{x}{a}\right|^n + \left|\frac{y}{b}\right|^n = 1$$

When `n = 2` this is an ordinary ellipse. As n increases the shape approaches a rectangle; as `n` decreases toward `1` it becomes a diamond; values below `1` produce an astroid-like pinched form. Lamé introduced this family of curves while studying crystal elasticity, and the Danish mathematician Piet Hein later popularized them in the 1960s as a design element, using `n = 2.5` superellipses for urban planing (Sergels Torg in Stockholm) and furniture.

Gielis extended Lamé's idea by introducing separate exponents for the cosine and sine terms (`n2`, `n3`), an independent shape exponent `n1`, as well as a symmetry parameter m that controls rotational repetition. He published his findings in the *American Journal of Botany* (2003), framing it as a tool for describing biological morphology rather than a purely mathematical curiosity.

## Significance

The superformula is notable for how much geometric diversity emerges from so few parameters. A single continuous path through parameter space can morph a circle into a triangle, a starfish, or a flower, making it well suited for generative art, procedural modeling and the kind of interactive morphing used in this project.
