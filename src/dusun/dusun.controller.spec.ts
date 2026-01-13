import { Test, TestingModule } from '@nestjs/testing';
import { DusunController } from './dusun.controller';

describe('DusunController', () => {
  let controller: DusunController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DusunController],
    }).compile();

    controller = module.get<DusunController>(DusunController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
