uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;      // de 0 a 1, con el origen arriba a la izquierda
varying vec2 v_uv;

void main() {
    vec2 proporcion = vec2(u_resolution.x / u_resolution.y, 1.0);
    vec2 p = (v_uv - 0.5) * proporcion;
    vec2 m = (vec2(u_mouse.x, 1.0 - u_mouse.y) - 0.5) * proporcion;
    float t = u_time * 0.25;

    // Ondas que se deforman unas a otras
    vec2 q = p * 3.0;
    for (int i = 1; i < 5; i++) {
        float n = float(i);
        q += vec2(sin(q.y * 1.3 + t * n), cos(q.x * 1.1 - t)) * 0.55 / n;
    }

    // El mouse levanta la superficie a su alrededor
    float cerca = exp(-6.0 * dot(p - m, p - m));
    float altura = sin(q.x + q.y + cerca * 3.0) * 0.5 + 0.5;
    float cresta = smoothstep(0.42, 0.5, fract(altura * 5.0)) - smoothstep(0.5, 0.58, fract(altura * 5.0));

    vec3 color = mix(vec3(0.00, 0.28, 0.55), vec3(0.99, 0.50, 0.50), altura);
    color = mix(color, vec3(0.76, 0.85, 0.95), cresta * 0.8);
    gl_FragColor = vec4(color, 1.0);
}
