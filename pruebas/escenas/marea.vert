// Pasa la posición de cada punto (de 0 a 1) al fragment shader.
// Así la imagen no depende de la densidad de píxeles de la pantalla.
varying vec2 v_uv;

void main() {
    v_uv = uv;
    gl_Position = vec4(position, 1.0);
}
