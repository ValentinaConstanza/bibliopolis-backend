import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  usuarios: Usuario[] = []

  constructor() {
    this.usuarios.push(
      new Usuario(1, "Juan", "Juan@prueba.cl", "xx", "123456")
    )
  }

  create(createUsuarioDto: CreateUsuarioDto): Usuario {
    const usuarioEncontrado = this.usuarios.find(
      (usuario: Usuario) =>
        usuario.correoelectronico === createUsuarioDto.correoelectronico
    );
    if (usuarioEncontrado) {
      throw new BadRequestException(`Usuario ya existe`)
    }
    const nuevoUsuario = new Usuario(
      this.usuarios.length + 1,
      createUsuarioDto.nombre,
      createUsuarioDto.correoelectronico,
      createUsuarioDto.contrasenia,
      createUsuarioDto.direccion,
    );
    this.usuarios.push(nuevoUsuario)

    return nuevoUsuario
  }

  findAll() {
    return this.usuarios;
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
