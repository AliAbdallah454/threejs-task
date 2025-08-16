import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'
import * as dat from 'dat.gui'
import { TextureLoader } from 'three'

import './style.css'

let canvas = document.getElementById('canvas') as HTMLCanvasElement

let scene = new THREE.Scene()

scene.background = new THREE.Color(0x222222)

let camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
)

camera.position.z = 7

let renderer = new THREE.WebGLRenderer({
    canvas: canvas, 
    antialias: true
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.setSize(window.innerWidth, window.innerHeight)

let controls = new OrbitControls(camera, renderer.domElement)
controls.update()

const catTexture = new TextureLoader().load("./cat.png")

const segments = 6
const boxGeometry = new THREE.BoxGeometry(1, 1, 1, segments, segments, segments)
const sphereGeometry = new THREE.SphereGeometry(1, 32, 32)

const redBoxMaterial = new THREE.MeshStandardMaterial({ color: 0xFF0000, wireframe: true })
const greenSphereMaterial = new THREE.MeshStandardMaterial({ color: 0x00FF00, wireframe: true })
const blueBoxMaterial = new THREE.MeshStandardMaterial({ map: catTexture })
const redBox = new THREE.Mesh(boxGeometry, redBoxMaterial)
const greenSphere = new THREE.Mesh(sphereGeometry, greenSphereMaterial)
const blueBox = new THREE.Mesh(boxGeometry, blueBoxMaterial)

const marg = 2.5
redBox.position.x = -marg
greenSphere.position.x = 0
blueBox.position.x = marg

redBox.castShadow = true
greenSphere.castShadow = true
blueBox.castShadow = true

scene.add(redBox)
scene.add(greenSphere)
scene.add(blueBox)

const planeGeometry = new THREE.BoxGeometry(20, 1, 12)
const planeMaterial = new THREE.MeshStandardMaterial({color: 0x808080})
const plane = new THREE.Mesh(planeGeometry, planeMaterial)

plane.position.y = -3
plane.receiveShadow = true
scene.add(plane)

const wallGeometry = new THREE.PlaneGeometry(20, 10)
const wallMaterial = new THREE.MeshStandardMaterial({color: 0xaaaaaa})
const wall = new THREE.Mesh(wallGeometry, wallMaterial)
wall.position.z = -4
wall.receiveShadow = true
scene.add(wall)

const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 0.8)
directionalLight.position.set(0, 0, 4)
directionalLight.castShadow = true

directionalLight.shadow.mapSize.width = 2048
directionalLight.shadow.mapSize.height = 2048
directionalLight.shadow.camera.near = 0.5
directionalLight.shadow.camera.far = 50
directionalLight.shadow.camera.left = -10
directionalLight.shadow.camera.right = 10
directionalLight.shadow.camera.top = 10
directionalLight.shadow.camera.bottom = -10
scene.add(directionalLight)

const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight)
scene.add(directionalLightHelper)

const gui = new dat.GUI()
const ambientLightingFolder = gui.addFolder('Ambient Lighting')
const directionalLightingFolder = gui.addFolder("Directional Lighting")

const ambientLightingControls = {
    ambientIntensity: 0.6,
	ambientEnable: true
}

const directionalLightingControls = {
	xpos: 0,
	ypos: 0,
	zpos: 4,
	visible: true,
	helperVisible: true
}

ambientLightingFolder.add(ambientLightingControls, 'ambientEnable').onChange((value: boolean) => {
    ambientLight.visible = value
})
ambientLightingFolder.add(ambientLightingControls, 'ambientIntensity', 0, 3).onChange((value: number) => {
    ambientLight.intensity = value
})


directionalLightingFolder.add(directionalLightingControls, "visible").onChange((value: boolean) => {
	directionalLight.visible = value
})
directionalLightingFolder.add(directionalLightingControls, "helperVisible").onChange((value: boolean) => {
	directionalLightHelper.visible = value
})
directionalLightingFolder.add(directionalLightingControls, "xpos", -5, 5).onChange((value: number) => {
	directionalLight.position.x = value	
})
directionalLightingFolder.add(directionalLightingControls, "ypos", -5, 5).onChange((value: number) => {
	directionalLight.position.y = value	
})
directionalLightingFolder.add(directionalLightingControls, "zpos", 0, 10).onChange((value: number) => {
	directionalLight.position.z = value	
})

function animate() {
    requestAnimationFrame(animate)
	renderer.render(scene, camera)
}
animate()