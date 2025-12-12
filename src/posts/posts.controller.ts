import { Body, Controller, Get, Post, Patch, Param, Delete} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostRequest } from './dto/create-post-request';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @Get()
    async getPosts() {
        return this.postsService.getPosts();
    }

    // @Patch(':id')
    // async updatePost(
    // @Param('id') postId: string,
    // @Body() request: {content : string},
    // ) {
    //     return this.postsService.updatePost(parseint(postId), request);
    // }

    @Patch(':id')
    async updatePost(
        @Param('id') postId: string,
        @Body() request: { content: string },
    ) {
        return this.postsService.updatePost(parseInt(postId), request);
    }

    @Post()
    async createPost(@Body() post: CreatePostRequest) {
        return this.postsService.createPost(post);
    }

    @Delete(':id')
    async deletePost(@Param('id') postId: string) {
        return this.postsService.deletePost(parseInt(postId));
    }

    
}