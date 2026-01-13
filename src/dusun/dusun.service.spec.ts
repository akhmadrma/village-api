import { Test, TestingModule } from '@nestjs/testing';
import { DusunService } from './dusun.service';

describe('DusunService', () => {
  let service: DusunService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DusunService],
    }).compile();

    service = module.get<DusunService>(DusunService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
